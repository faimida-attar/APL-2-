const express = require("express");
const app = express();
const PORT = 3001;

const getRoutes = require("./routes/getRoutes.cjs");
const postRoutes = require("./routes/postRoutes.cjs");

// Middleware to parse JSON/form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Use modular routes
app.use("/", getRoutes);
app.use("/", postRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).send(`<h1>404 Not Found</h1><a href="/">Back Home</a>`);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
