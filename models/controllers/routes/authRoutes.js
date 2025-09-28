const express = require("express");
const router = express.Router();

// Dummy login route
router.post("/", (req, res) => {
  res.json({ message: "Login route working" });
});

module.exports = router;
