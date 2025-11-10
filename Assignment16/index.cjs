// index.cjs
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3003;

// Use body-parser to handle POST requests
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Atlas connection
const uri = "mongodb+srv://powarsneha:snehal15@cluster0.yjecbta.mongodb.net/Alzheimers_DB?retryWrites=true&w=majority";
const client = new MongoClient(uri);

let usersCollection;

async function startServer() {
    try {
        await client.connect();
        const db = client.db("alzheimers_db");
        // Database name
        usersCollection = db.collection("users"); // Collection name
        console.log("Connected to MongoDB Atlas");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("MongoDB connection error:", err);
    }
}

startServer();

// ----------------- ROUTES ------------------

// Home - List all users
app.get("/", async (req, res) => {
    const users = await usersCollection.find({}).toArray();

    let userList = users.map(
        (user) => `<tr>
      <td>${user._id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td><a href="/delete/${user._id}">Delete</a></td>
    </tr>`
    ).join("");

    res.send(`
    <html>
      <head>
        <title>Users List</title>
        <style>
          body { font-family: Arial; padding: 20px; background: #f5f5f5; }
          table { width: 70%; border-collapse: collapse; margin-bottom: 20px; }
          th, td { border: 1px solid #ccc; padding: 10px; text-align: left; }
          th { background-color: #1976d2; color: white; }
          a { text-decoration: none; color: #f44336; font-weight: bold; }
          form { margin-top: 20px; }
          input { padding: 5px; margin: 5px; width: 200px; }
          button { padding: 5px 10px; background-color: #4caf50; color: white; border: none; cursor: pointer; }
        </style>
      </head>
      <body>
        <h1>Users List</h1>
        <table>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
          ${userList}
        </table>

        <h2>Add New User</h2>
        <form action="/add" method="POST">
          <input type="text" name="name" placeholder="Name" required />
          <input type="email" name="email" placeholder="Email" required />
          <button type="submit">Add User</button>
        </form>
      </body>
    </html>
  `);
});

// Add user
app.post("/add", async (req, res) => {
    const { name, email } = req.body;
    await usersCollection.insertOne({ name, email });
    res.redirect("/");
});

// Delete user
app.get("/delete/:id", async (req, res) => {
    const id = req.params.id;
    await usersCollection.deleteOne({ _id: ObjectId(id) });
    res.redirect("/");
});
