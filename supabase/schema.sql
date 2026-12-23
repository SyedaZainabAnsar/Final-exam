create table books (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  genre text not null,
  "publishedYear" integer not null,
  "isAvailable" boolean not null default true,
  created_at timestamptz default now()
);

insert into books (title, author, genre, "publishedYear") values
  ('Clean Code', 'Robert C. Martin', 'Programming', 2008),
  ('The Alchemist', 'Paulo Coelho', 'Fiction', 1988),
  ('A Brief History of Time', 'Stephen Hawking', 'Science', 1988);
