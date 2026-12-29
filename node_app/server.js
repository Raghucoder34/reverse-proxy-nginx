const express = require("express");

const app = express();
const instance = process.env.INSTANCE_NAME || "Unknown";

app.get("/", (req, res) => {
  res.send(`Hello from Node.js Backend Instance: ${instance}`);
});

app.get("/users", (req, res) => {
  res.json({
    users: ["Raghu", "John", "David"],
  });
});

app.get("/new-feature", (req, res) => {
  res.send("This is a new feature implemented by a contributor!!");
});

app.listen(3000, () => {
  console.log("Application running on port 3000");
});
