require("dotenv").config();
const express = require("express");
const { sequelize, Book } = require("./db");
const authMiddleware = require("./auth");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get("/api/books", async (req, res) => {
  try {
    const books = await Book.findAll();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

app.get("/api/books/:bookId", async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.bookId);

    if (!book) {
      return res.status(404).json({ error: "Nie znaleziono książki" });
    }

    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

app.post("/api/books", authMiddleware, async (req, res) => {
  try {
    const { title, author, year } = req.body;

    if (!title || !author || !year) {
      return res
        .status(400)
        .json({ error: "Wymagane pola: title, author, year" });
    }

    const newBook = await Book.create({ title, author, year });

    res.status(201).json({ id: newBook.id });
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

app.delete("/api/books/:bookId", authMiddleware, async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.bookId);

    if (!book) {
      return res.status(404).json({ error: "Nie znaleziono książki" });
    }

    await book.destroy();
    res.status(200).json({ message: "Książka usunięta" });
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

async function start() {
  try {
    await sequelize.sync();
    console.log("Baza danych SQLite zsynchronizowana.");

    app.listen(PORT, () => {
      console.log(`Serwis książek działa na http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Nie udało się uruchomić serwera:", err);
  }
}

start();
