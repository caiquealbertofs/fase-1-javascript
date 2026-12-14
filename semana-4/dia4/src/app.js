const express = require("express");
const booksRouter = require("./routes/books.routes");
const { greetingQuerySchema } = require("./schemas");
const { ValidationError, NotFoundError } = require("./errors");

const app = express();

// ------------------------------- MIDDLEWARE -------------------------------
app.use((req, res, next) => {
  console.log(`METHOD: ${req.method} URL: ${req.url}`);
  next();
});

app.use(express.json());

// ---------------------------------- ROUTES --------------------------------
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

// ----------------------------- BOOKS ROUTER -------------------------------
app.use("/books", booksRouter);

// ----------------------------- MIDDLEWARE 404 -----------------------------
app.use((req, res, next) => {
  next(new NotFoundError("route not found"));
});

// --------------------------- ERROR HANDLER ---------------------------------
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

module.exports = app;
