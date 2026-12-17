require("dotenv").config();
const express = require("express");
const { sequelize, Order } = require("./db");
const authMiddleware = require("./auth");

const app = express();
const PORT = process.env.PORT || 3002;
const BOOKS_SERVICE_URL =
  process.env.BOOKS_SERVICE_URL || "http://localhost:3001";

app.use(express.json());

async function checkBookExists(bookId) {
  const response = await fetch(`${BOOKS_SERVICE_URL}/api/books/${bookId}`);
  return response.ok; // true dla statusu 200, false np. dla 404
}

app.get("/api/orders/:userId", async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.params.userId },
    });
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

app.post("/api/orders", authMiddleware, async (req, res) => {
  try {
    const { userId, bookId, quantity } = req.body;

    if (!userId || !bookId || !quantity || quantity <= 0) {
      return res.status(400).json({
        error: "Wymagane poprawne pola: userId, bookId, quantity (> 0)",
      });
    }

    let exists;
    try {
      exists = await checkBookExists(bookId);
    } catch (fetchErr) {
      return res.status(503).json({
        error:
          "Nie można połączyć się z Serwisem 1 (książki). Upewnij się, że działa.",
      });
    }

    if (!exists) {
      return res
        .status(404)
        .json({ error: `Książka o id=${bookId} nie istnieje` });
    }

    const newOrder = await Order.create({ userId, bookId, quantity });
    res.status(201).json({ id: newOrder.id });
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

app.delete("/api/orders/:orderId", authMiddleware, async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.orderId);

    if (!order) {
      return res.status(404).json({ error: "Nie znaleziono zamówienia" });
    }

    await order.destroy();
    res.status(200).json({ message: "Zamówienie usunięte" });
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

app.patch("/api/orders/:orderId", authMiddleware, async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.orderId);

    if (!order) {
      return res.status(404).json({ error: "Nie znaleziono zamówienia" });
    }

    const { quantity, bookId } = req.body;

    if (bookId !== undefined) {
      try {
        const exists = await checkBookExists(bookId);
        if (!exists) {
          return res
            .status(404)
            .json({ error: `Książka o id=${bookId} nie istnieje` });
        }
      } catch (fetchErr) {
        return res.status(503).json({
          error: "Nie można połączyć się z Serwisem 1 (książki).",
        });
      }
      order.bookId = bookId;
    }

    if (quantity !== undefined) {
      if (quantity <= 0) {
        return res
          .status(400)
          .json({ error: "quantity musi być większe od 0" });
      }
      order.quantity = quantity;
    }

    await order.save();
    res.status(200).json(order);
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

async function start() {
  try {
    await sequelize.sync();
    console.log("Baza danych SQLite (orders) zsynchronizowana.");

    app.listen(PORT, () => {
      console.log(`Serwis zamówień działa na http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Nie udało się uruchomić serwera:", err);
  }
}

start();
