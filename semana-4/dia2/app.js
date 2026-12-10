const express = require("express");
const app = express();
const { ValidationError, NotFoundError } = require("./errors");

app.use((req, res, next) => {
  console.log(`METHOD: ${req.method} URL: ${req.url}`);
  next();
});

app.use(express.json());

const books = [
  { id: 1, title: "The Hobbit" },
  { id: 2, title: "1984" },
];

const isValidTitle = (title) => {
  return typeof title === "string" && title.trim() !== "";
};

let nextId = 3;

// ----------------------------------- GET -----------------------------------
app.get("/", (req, res) => {
  res.json({ message: "API is up" });
});

app.get("/greeting", (req, res) => {
  const name = req.query.name;
  if (typeof name !== "string" || name.trim() === "") {
    throw new ValidationError("name is required");
  }
  res.status(200).json({ message: `Hello, ${name}!` });
});

app.get("/books", (req, res) => {
  const title = req.query.title;
  if (title === undefined) {
    return res.status(200).json(books);
  }
  if (typeof title !== "string") {
    throw new ValidationError("title must be a string");
  }
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(title.toLowerCase()),
  );
  return res.status(200).json(filteredBooks);
});

app.get("/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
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
  const title = req.body?.title;
  if (!isValidTitle(title)) {
    throw new ValidationError("title is required");
  }
  const newBook = {
    id: nextId,
    title: title.trim(),
  };
  books.push(newBook);
  nextId += 1;
  res.status(201).json(newBook);
});
// ----------------------------------- PUT -----------------------------------
app.put("/books/:id", (req, res) => {
  const title = req.body?.title;
  const bookId = Number(req.params.id);
  const bookIndex = books.findIndex((book) => {
    return book.id === bookId;
  });

  if (bookIndex === -1) {
    throw new NotFoundError("book not found");
  }

  if (!isValidTitle(title)) {
    throw new ValidationError("title is required");
  }
  const updatedBook = {
    id: bookId,
    title: title.trim(),
  };
  books[bookIndex] = updatedBook;
  return res.status(200).json(updatedBook);
});
// ----------------------------------- DELETE -----------------------------------
app.delete("/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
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
