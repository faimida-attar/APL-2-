const express = require("express");
const app = express();
const PORT = 3000;

// Home Page
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Home</title>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f5f5f5; text-align: center; padding: 50px; }
          nav a { margin: 0 15px; text-decoration: none; color: #1976d2; font-weight: bold; }
          h1 { color: #4caf50; }
          p { font-size: 18px; }
          img { width: 300px; margin-top: 20px; border-radius: 10px; }
        </style>
      </head>
      <body>
        <h1>Welcome to Express.js Web Demo</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <p>This is a simple homepage created using Express.js.</p>
        <img src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=80" alt="Web Demo">
      </body>
    </html>
  `);
});

// About Page
// About Page
app.get("/about", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>About</title>
        <style>
          body { font-family: Arial, sans-serif; background-color: #e3f2fd; text-align: center; padding: 50px; }
          nav a { margin: 0 15px; text-decoration: none; color: #1976d2; font-weight: bold; }
          h1 { color: #ff9800; }
          p { font-size: 18px; text-align: justify; max-width: 800px; margin: 20px auto; line-height: 1.6; }
        </style>
      </head>
      <body>
        <h1>About Page</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <p>
          Welcome to our Express.js demo project. This project demonstrates how to create a basic web application using Node.js and Express.js, allowing users to navigate between multiple pages seamlessly. 
          Express.js is a flexible and minimal framework that provides robust features for building web applications and APIs. In this project, we have created three pages: Home, About, and Contact, each providing relevant information to the user. 
          The About page specifically explains the purpose of this project, showcasing how to handle routing, render HTML content, and apply inline CSS for styling. 
          Users can explore the navigation links to switch between pages, which helps understand server-side routing. This project is ideal for learning the fundamentals of web development using Node.js and Express.js, and it can be extended to include more features such as forms, databases, and APIs.
        </p>
      </body>
    </html>
  `);
});

// Contact Page
app.get("/contact", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Contact</title>
        <style>
          body { font-family: Arial, sans-serif; background-color: #fff3e0; text-align: center; padding: 50px; }
          nav a { margin: 0 15px; text-decoration: none; color: #1976d2; font-weight: bold; }
          h1 { color: #f44336; }
          p { font-size: 18px; }
          img { width: 300px; margin-top: 20px; border-radius: 10px; }
        </style>
      </head>
      <body>
        <h1>Contact Page</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <p>Email us at <strong>demo@example.com</strong> or call <strong>+91-1234567890</strong></p>
        <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=80" alt="Contact">
      </body>
    </html>
  `);
});

// 404 Page
app.use((req, res) => {
  res.status(404).send(`
    <html>
      <head>
        <title>404</title>
        <style>
          body { font-family: Arial, sans-serif; background-color: #ffcdd2; text-align: center; padding: 50px; }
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

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
