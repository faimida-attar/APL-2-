const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ------------------
// GET Request Demo
// ------------------
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Express Request & Response Demo</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background-color: #f5f5f5; }
          h1 { color: #4caf50; }
          form { margin-top: 20px; }
          input { padding: 8px; margin: 5px; width: 250px; }
          button { padding: 8px 15px; background-color: #1976d2; color: white; border: none; cursor: pointer; }
          button:hover { background-color: #0d47a1; }
        </style>
      </head>
      <body>
        <h1>Express Request & Response Demo</h1>
        <p>Submit your details using the form below:</p>

        <form action="/submit" method="POST">
          <input type="text" name="name" placeholder="Enter Name" required><br>
          <input type="email" name="email" placeholder="Enter Email" required><br>
          <button type="submit">Submit</button>
        </form>
      </body>
    </html>
  `);
});

// ------------------
// POST Request Demo
// ------------------
app.post("/submit", (req, res) => {
  const { name, email } = req.body;
  res.send(`
    <html>
      <head>
        <title>Form Submitted</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background-color: #fff3e0; }
          h2 { color: #f44336; }
          p { font-size: 18px; }
          a { text-decoration: none; color: #1976d2; font-weight: bold; }
        </style>
      </head>
      <body>
        <h2>Form Submitted Successfully!</h2>
        <p>Name: <strong>${name}</strong></p>
        <p>Email: <strong>${email}</strong></p>
        <a href="/">Go Back Home</a>
      </body>
    </html>
  `);
});

// ------------------
// 404 Handler
// ------------------
app.use((req, res) => {
  res.status(404).send(`
    <html>
      <head>
        <title>404 Not Found</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background-color: #ffcdd2; }
          h1 { color: #b71c1c; }
          a { text-decoration: none; color: #1976d2; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>404 Page Not Found</h1>
        <p>The page you requested does not exist.</p>
        <a href="/">Go Back Home</a>
      </body>
    </html>
  `);
});

// ------------------
// Start Server
// ------------------
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
