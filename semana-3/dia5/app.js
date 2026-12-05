const express = require("express");
const app = express();

app.use(express.json());

const books = [
  { id: 1, title: "The Hobbit" },
  { id: 2, title: "1984" },
];
// ----------------------------------- GET -----------------------------------
app.get("/", (req, res) => {
  res.json({ message: "API is up" });
});

app.get("/greeting", (req, res) => {
  const name = req.query.name;
  if (name !== undefined) {
    res.status(200).json({ message: `Hello, ${name}!` });
  } else {
    res.status(400).json({ error: "name is required" });
  }
});

app.get("/books", (req, res) => {
  const title = req.query.title;
  if (title === undefined) {
    res.status(200).json(books);
  } else {
    const book = books.filter((book) =>
      book.title.toLowerCase().includes(title.toLowerCase()),
    );
    res.status(200).json(book);
  }
});

app.get("/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
  const book = books.find((book) => {
    return book.id === bookId;
  });
  if (book !== undefined) {
    res.status(200).json(book);
  } else {
    res.status(404).json({ error: "book not found" });
  }
});
// ----------------------------------- POST -----------------------------------
app.post("/books", (req, res) => {
  const title = req.body?.title;
  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      error: "title is required",
    });
  }
  const id =
    books.reduce((highestId, book) => {
      if (book.id > highestId) {
        return book.id;
      } else {
        return highestId;
      }
    }, 0) + 1;
  const newBook = {
    id: id,
    title: title.trim(),
  };
  books.push(newBook);
  res.status(201).json(newBook);
});
// ----------------------------------------------------------------------------
app.use((req, res) => {
  return res.status(404).json({
    error: "route not found",
  });
});
// ----------------------------------------------------------------------------

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
