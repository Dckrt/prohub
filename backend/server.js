const express = require("express");
const cors = require("cors");

const app = express(); // ✅ ito yung nawawala sayo

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});