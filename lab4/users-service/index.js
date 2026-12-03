require("dotenv").config();
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sequelize, User } = require("./db");

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

app.post("/api/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Wymagane pola: email i password" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res
        .status(409)
        .json({ error: "Użytkownik z tym adresem email już istnieje" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      email,
      password: hashedPassword,
    });

    res.status(201).json({ id: newUser.id });
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Wymagane pola: email i password" });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: "Nieprawidłowy email lub hasło" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Nieprawidłowy email lub hasło" });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.status(200).json({ token });
  } catch (err) {
    res.status(500).json({ error: "Błąd serwera" });
  }
});

async function start() {
  try {
    await sequelize.sync();
    console.log("Baza danych SQLite (users) zsynchronizowana.");

    app.listen(PORT, () => {
      console.log(`Serwis użytkowników działa na http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Nie udało się uruchomić serwera:", err);
  }
}

start();
