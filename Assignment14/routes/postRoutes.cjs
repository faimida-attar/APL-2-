const express = require("express");
const router = express.Router();

// POST form submission
router.post("/submit", (req, res) => {
  const { username, email } = req.body;
  res.send(`
    <h2>POST Request Received!</h2>
    <p>Username: <strong>${username}</strong></p>
    <p>Email: <strong>${email}</strong></p>
    <a href="/">Go Back</a>
  `);
});

module.exports = router;
