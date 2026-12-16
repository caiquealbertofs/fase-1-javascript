const express = require("express");
const taskRouter = require("./routes/tasks.routes");
const { NotFoundError } = require("./errors");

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

// ----------------------------- TASKS ROUTER -------------------------------
app.use("/tasks", taskRouter);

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
