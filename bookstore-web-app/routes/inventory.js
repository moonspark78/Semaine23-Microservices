const { Router } = require("express");
const fetch = require("node-fetch");
const router = Router();

const BOOK_API_URL = process.env.BOOK_API_URL || "http://localhost:3000";

router.get("/", function (req, res) {
  fetch(`${BOOK_API_URL}/books`)
    .then((res) => res.json())
    .then((json) => {
      res.render("inventory", {
        books: json,
      });
    });
});

router.post("/add", function (req, res) {
  console.log(req.body);
  fetch(`${BOOK_API_URL}/books`, {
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