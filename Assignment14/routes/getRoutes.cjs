const express = require("express");
const router = express.Router();

// Home page GET
router.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Express GET Demo</title>
        <style>
          body { font-family: Arial; text-align: center; padding: 50px; background-color: #e3f2fd; }
          h1 { color: #1976d2; }
          input, button { padding: 8px; margin: 5px; }
          button { background-color: #4caf50; color: white; border: none; cursor: pointer; }
        </style>
      </head>
      <body>
        <h1>GET & POST Demo</h1>
        <form action="/submit" method="POST">
          <input type="text" name="username" placeholder="Enter Name" required><br>
          <input type="email" name="email" placeholder="Enter Email" required><br>
          <button type="submit">Submit</button>
        </form>
        <br>
        <form action="/greet" method="GET">
          <input type="text" name="name" placeholder="Enter Name" required>
          <button type="submit">Greet Me</button>
        </form>
      </body>
    </html>
  `);
});

// GET greeting with query
router.get("/greet", (req, res) => {
  const { name } = req.query;
  res.send(`<h2>Hello, ${name}! This is GET request response.</h2><a href="/">Back</a>`);
});

module.exports = router;
