const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 9001;
const BOOK_URL = process.env.BOOK_SERVICE_URL || "http://localhost:3000";
const ORDER_URL = process.env.ORDER_SERVICE_URL || "http://localhost:3001";
const PAYMENT_URL = process.env.PAYMENT_SERVICE_URL || "http://localhost:3002";

// Route Books -> Microservice Inventory Book (3000)
app.get("/books", async (req, res) => {
  try {
    const response = await fetch(`${BOOK_URL}/books`);
    res.json(await response.json());
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.post("/books", async (req, res) => {
  try {
    const response = await fetch(`${BOOK_URL}/books`, {
      method: "POST",
      body: JSON.stringify(req.body),
      headers: { "Content-Type": "application/json" },
    });
    res.status(response.status).json(await response.json());
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// Route Orders -> Microservice Order (3001)
app.get("/orders", async (req, res) => {
  try {
    const response = await fetch(`${ORDER_URL}/orders`);
    res.json(await response.json());
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.post("/orders", async (req, res) => {
  try {
    const response = await fetch(`${ORDER_URL}/orders`, {
      method: "POST",
      body: JSON.stringify(req.body),
      headers: { "Content-Type": "application/json" },
    });
    res.status(response.status).json(await response.json());
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// Route Payments -> Microservice Payment (3002)
app.get("/payments", async (req, res) => {
  try {
    const response = await fetch(`${PAYMENT_URL}/payments`);
    res.json(await response.json());
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.post("/payments", async (req, res) => {
  try {
    const response = await fetch(`${PAYMENT_URL}/payments`, {
      method: "POST",
      body: JSON.stringify(req.body),
      headers: { "Content-Type": "application/json" },
    });
    res.status(response.status).json(await response.json());
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});