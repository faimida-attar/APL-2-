const express = require("express");
const app = express();
const PORT = 3000;


app.set("view engine", "ejs");
app.set("views", __dirname + "/views");


app.get("/", (req, res) => {
  res.render("pages/home", { title: "Home Page" });
});

app.get("/about", (req, res) => {
  res.render("pages/about", { title: "About Page" });
});


app.get("/contact", (req, res) => {
  res.render("pages/contact", { title: "Contact Page" });
});


app.use((req, res) => {
  res.status(404).send("<h1>404 Page Not Found</h1><a href='/'>Go Back Home</a>");
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
