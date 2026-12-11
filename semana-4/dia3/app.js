const express = require("express");
const app = express();
const {
  bookSchema,
  bookQuerySchema,
  greetingQuerySchema,
} = require("./schemas");
const { ValidationError, NotFoundError } = require("./errors");
const { z } = require("zod");

app.use((req, res, next) => {
  console.log(`METHOD: ${req.method} URL: ${req.url}`);
  next();
});

app.use(express.json());

const books = [
  { id: 1, title: "The Hobbit" },
  { id: 2, title: "1984" },
];

const parseId = (value) => {
  const result = z.coerce.number().int().positive().safeParse(value);
  if (result.success === false) {
    throw new ValidationError("id must be a positive integer");
  }
  return result.data;
};

let nextId = 3;

// ----------------------------------- GET -----------------------------------
app.get("/", (req, res) => {
  res.json({ message: "API is up" });
});

app.get("/greeting", (req, res) => {
  const result = greetingQuerySchema.safeParse(req.query);
  if (result.success === false) {
    throw new ValidationError(result.error.issues[0].message);
  }
  const name = result.data.name;
  res.status(200).json({ message: `Hello, ${name}!` });
});

app.get("/books", (req, res) => {
  const result = bookQuerySchema.safeParse(req.query);
  if (result.success === false) {
    throw new ValidationError(result.error.issues[0].message);
  }
  const title = result.data.title;
  if (title === undefined) {
    return res.status(200).json(books);
  }
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(title.toLowerCase()),
  );
  return res.status(200).json(filteredBooks);
});

app.get("/books/:id", (req, res) => {
  const bookId = parseId(req.params.id);
  const foundBook = books.find((candidate) => {
    return candidate.id === bookId;
  });
  if (foundBook !== undefined) {
    res.status(200).json(foundBook);
  } else {
    throw new NotFoundError("book not found");
  }
});
// ----------------------------------- POST -----------------------------------
app.post("/books", (req, res) => {
  const result = bookSchema.safeParse(req.body ?? {});
  if (result.success === false) {
    throw new ValidationError(result.error.issues[0].message);
  }
  const newBook = {
    id: nextId,
    ...result.data,
  };
  books.push(newBook);
  nextId += 1;
  res.status(201).json(newBook);
});
// ----------------------------------- PUT -----------------------------------
app.put("/books/:id", (req, res) => {
  const bookId = parseId(req.params.id);
  const bookIndex = books.findIndex((book) => {
    return book.id === bookId;
  });

  if (bookIndex === -1) {
    throw new NotFoundError("book not found");
  }

  const result = bookSchema.safeParse(req.body ?? {});
  if (result.success === false) {
    throw new ValidationError(result.error.issues[0].message);
  }

  const updatedBook = {
    id: bookId,
    ...result.data,
  };
  books[bookIndex] = updatedBook;

  return res.status(200).json(updatedBook);
});
// ----------------------------------- DELETE -----------------------------------
app.delete("/books/:id", (req, res) => {
  const bookId = parseId(req.params.id);
  const bookIndex = books.findIndex((book) => {
    return book.id === bookId;
  });
  if (bookIndex === -1) {
    throw new NotFoundError("book not found");
  }
  books.splice(bookIndex, 1);
  return res.status(204).send();
});
// ----------------------------- MIDDLEWARE ERRORS-----------------------------
app.use((req, res, next) => {
  next(new NotFoundError("route not found"));
});
app.use((err, req, res, next) => {
  const statusCode = err.statusCode ?? 500;
  if (statusCode < 500) {
    return res.status(statusCode).json({
      error: err.message,
    });
  }
  console.error(err);
  return res.status(statusCode).json({
    error: "internal server error",
  });
});
// ----------------------------------------------------------------------------
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
