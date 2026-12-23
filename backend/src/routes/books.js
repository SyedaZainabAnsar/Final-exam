const express = require("express");
const supabase = require("../db");
const { checkBook } = require("../validate");

const router = express.Router();
const FIELDS = ["title", "author", "genre", "publishedYear", "isAvailable"];

// keep only the allowed fields, and trim text
function pick(body) {
  const out = {};
  for (const f of FIELDS) {
    if (body[f] !== undefined) out[f] = typeof body[f] === "string" ? body[f].trim() : body[f];
  }
  return out;
}

const notFound = (res) => res.status(404).json({ message: "Book not found" });
const fail = (res, err) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
};

// an id that is not a number cannot exist
router.param("id", (req, res, next, id) => (/^\d{1,15}$/.test(id) ? next() : notFound(res)));

router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase.from("books").select("*").order("id");
    if (error) throw error;
    res.json(data);
  } catch (err) { fail(res, err); }
});

router.get("/:id", async (req, res) => {
  try {
    const { data, error } = await supabase.from("books").select("*").eq("id", req.params.id).maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.json(data);
  } catch (err) { fail(res, err); }
});

router.post("/", async (req, res) => {
  try {
    const message = checkBook(req.body);
    if (message) return res.status(400).json({ message });
    const { data, error } = await supabase.from("books").insert(pick(req.body)).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) { fail(res, err); }
});

router.patch("/:id", async (req, res) => {
  try {
    const message = checkBook(req.body, true);
    if (message) return res.status(400).json({ message });
    const changes = pick(req.body);
    if (Object.keys(changes).length === 0) return res.status(400).json({ message: "Nothing to update" });
    const { data, error } = await supabase.from("books").update(changes).eq("id", req.params.id).select().maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.json(data);
  } catch (err) { fail(res, err); }
});

router.delete("/:id", async (req, res) => {
  try {
    const { data, error } = await supabase.from("books").delete().eq("id", req.params.id).select().maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.json({ message: "Book deleted" });
  } catch (err) { fail(res, err); }
});

module.exports = router;
