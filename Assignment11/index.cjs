const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "demo.txt");

fs.writeFile(filePath, "Hello, this is Node.js File System Demo!\n", (err) => {
  if (err) throw err;
  console.log("File created and written successfully.");

  fs.appendFile(filePath, "Appending new line to the file.\n", (err) => {
    if (err) throw err;
    console.log("Data appended successfully.");

    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) throw err;
      console.log("File content:\n" + data);

      console.log("File demo.txt is saved in folder:", __dirname);
    });
  });
});
