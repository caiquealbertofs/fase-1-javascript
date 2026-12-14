const { NotFoundError } = require("../errors");

const books = [
  { id: 1, title: "The Hobbit" },
  { id: 2, title: "1984" },
];

let nextId = 3;

const listBooks = (title) => {
  if (title === undefined) {
    return books;
  }
  return books.filter((book) =>
    book.title.toLowerCase().includes(title.toLowerCase()),
  );
};

const getBookById = (id) => {
  const foundBook = books.find((candidate) => {
    return candidate.id === id;
  });
  if (foundBook === undefined) {
    throw new NotFoundError("book not found");
  }
  return foundBook;
};

const createBook = (data) => {
  const newBook = {
    ...data,
    id: nextId,
  };
  books.push(newBook);
  nextId += 1;
  return newBook;
};

const updateBook = (id, data) => {
  const existingBook = getBookById(id);
  const bookIndex = books.indexOf(existingBook);
  const updatedBook = {
    ...data,
    id: existingBook.id,
  };
  books[bookIndex] = updatedBook;
  return updatedBook;
};

const deleteBook = (id) => {
  const existingBook = getBookById(id);
  const bookIndex = books.indexOf(existingBook);
  books.splice(bookIndex, 1);
};

module.exports = { listBooks, getBookById, createBook, updateBook, deleteBook };
