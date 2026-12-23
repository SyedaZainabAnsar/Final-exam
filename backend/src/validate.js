// Returns an error message, or null when the data is fine.
// forUpdate = true: PATCH may send only some fields.
function checkBook(body, forUpdate = false) {
  if (!body || typeof body !== "object") return "Send a JSON body";

  for (const field of ["title", "author", "genre"]) {
    if (!forUpdate || body[field] !== undefined) {
      if (typeof body[field] !== "string" || body[field].trim() === "") {
        return field + " is required and cannot be empty";
      }
    }
  }
  if (!forUpdate || body.publishedYear !== undefined) {
    const year = body.publishedYear;
    if (!Number.isInteger(year) || year < 1000 || year > new Date().getFullYear()) {
      return "publishedYear must be a valid year";
    }
  }
  if (body.isAvailable !== undefined && typeof body.isAvailable !== "boolean") {
    return "isAvailable must be true or false";
  }
  return null;
}

module.exports = { checkBook };
