const { Router } = require("express");
const fetch = require("node-fetch");
const router = Router();

const GATEWAY_URL = process.env.GATEWAY_URL || "http://localhost:9001";

router.get("/", function (req, res) {
  fetch(`${GATEWAY_URL}/orders`)
    .then((res) => res.json())
    .then((json) => {
      res.render("orders", {
        orders: json,
      });
    });
});

router.post("/add", function (req, res) {
  const payload = {
    bookTitle: req.body.bookTitle,
    quantity: Number(req.body.quantity),
    status: req.body.status,
  };

  fetch(`${GATEWAY_URL}/orders`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: { "Content-Type": "application/json" },
  })
    .then(() => res.redirect("/orders"))
    .catch((err) => {
      throw err;
    });
});

module.exports = router;