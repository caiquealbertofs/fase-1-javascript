const http = require("http");

const books = [
  { id: 1, title: "O Hobbit" },
  { id: 2, title: "1984" },
  { id: 3, title: "Dom Casmurro" },
  { id: 4, title: "A Revolução dos Bichos" },
  { id: 5, title: "O Pequeno Príncipe" },
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  const url = new URL(req.url, "http://localhost");

  const pathname = url.pathname;
  const name = url.searchParams.get("nome");

  if (req.method === "GET" && pathname === "/") {
    res.statusCode = 200;
    res.end(JSON.stringify({ mensagem: "API no ar" }));
    return;
  } else if (req.method === "GET" && pathname === "/saudacao") {
    if (name !== null) {
      res.statusCode = 200;
      res.end(JSON.stringify({ mensagem: `Olá, ${name}!` }));
      return;
    } else {
      res.statusCode = 400;
      res.end(JSON.stringify({ erro: "nome é obrigatório" }));
      return;
    }
  } else if (req.method === "GET" && pathname === "/livros") {
    res.statusCode = 200;
    res.end(JSON.stringify(books));
    return;
  } else if (req.method === "GET" && pathname.startsWith("/livros/")) {
    const bookId = Number(pathname.split("/").pop());
    const book = books.find((book) => {
      return book.id === bookId;
    });
    if (book !== undefined) {
      res.statusCode = 200;
      res.end(JSON.stringify(book));
      return;
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ erro: "livro não encontrado" }));
      return;
    }
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ erro: "rota não encontrada" }));
    return;
  }
});

server.listen(3000, () => {
  console.log("Server in http://localhost:3000");
});
