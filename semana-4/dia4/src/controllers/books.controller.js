const booksService = require("../services/books.service");
const { bookSchema, bookQuerySchema } = require("../schemas");
const { ValidationError } = require("../errors");
const { z } = require("zod");

const validate = (schema, data) => {
  const result = schema.safeParse(data);

  if (result.success === false) {
    throw new ValidationError(result.error.issues[0].message);
  }

  return result.data;
};

const parseId = (value) => {
  const result = z.coerce.number().int().positive().safeParse(value);
  if (result.success === false) {
    throw new ValidationError("id must be a positive integer");
  }
  return result.data;
};

const booksController = {
  list: (req, res) => {
    const query = validate(bookQuerySchema, req.query);
    const books = booksService.listBooks(query.title);

    return res.status(200).json(books);
  },
  getById: (req, res) => {
    const id = parseId(req.params.id);
    const book = booksService.getBookById(id);

    return res.status(200).json(book);
  },
  create: (req, res) => {
    const data = validate(bookSchema, req.body ?? {});
    const newBook = booksService.createBook(data);

    return res.status(201).json(newBook);
  },
  update: (req, res) => {
    const id = parseId(req.params.id);
    booksService.getBookById(id);
    const dataValidated = validate(bookSchema, req.body ?? {});
    const bookUpdated = booksService.updateBook(id, dataValidated);

    return res.status(200).json(bookUpdated);
  },
  remove: (req, res) => {
    const id = parseId(req.params.id);
    booksService.deleteBook(id);

    return res.status(204).send();
  },
};

module.exports = booksController;
