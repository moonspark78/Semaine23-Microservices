const { Router } = require("express");
const fetch = require("node-fetch");
const router = Router();

const GATEWAY_URL = process.env.GATEWAY_URL || "http://localhost:9001";

router.get("/", function (req, res) {
  fetch(`${GATEWAY_URL}/payments`)
    .then((res) => res.json())
    .then((json) => {
      res.render("payments", {
        payments: json,
      });
    });
});

router.post("/add", function (req, res) {
  const payload = {
    orderId: req.body.orderId,
    amount: Number(req.body.amount),
    method: req.body.method,
  };

  fetch(`${GATEWAY_URL}/payments`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: { "Content-Type": "application/json" },
  })
    .then(() => res.redirect("/payments"))
    .catch((err) => {
      throw err;
    });
});

module.exports = router;