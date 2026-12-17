const { Router } = require("express");
const fetch = require("node-fetch");
const router = Router();

const GATEWAY_URL = process.env.GATEWAY_URL || "http://localhost:9001";

router.get("/", function (req, res) {
  fetch(`${GATEWAY_URL}/books`)
    .then((res) => res.json())
    .then((json) => {
      res.render("inventory", {
        books: json,
      });
    });
});

router.post("/add", function (req, res) {
  fetch(`${GATEWAY_URL}/books`, {
    method: "POST",
    body: JSON.stringify(req.body),
    headers: { "Content-Type": "application/json" },
  })
    .then(() => res.redirect("/inventory"))
    .catch((err) => {
      throw err;
    });
});

module.exports = router;