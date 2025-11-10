const http = require("http");
const readline = require("readline");

// Store user name globally
let userName = "Guest";

// Console input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter your name: ", (name) => {
  userName = name || "Guest"; // default if empty
  console.log(`Hello, ${userName}! Welcome to Node.js Console Demo.`);
  rl.close();
});

// Web server starts immediately
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`<h1>Hello, ${userName}! Welcome to Node.js Web Server Demo</h1>`);
});

server.listen(3000, () => {
  console.log("Node.js web server is running at http://localhost:3000");
});
