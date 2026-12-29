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

app.listen(3000, () => {
  console.log("Application running on port 3000");
});
