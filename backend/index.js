const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

const mongoUri = process.env.MONGO_URI;

if (!mongoUri || mongoUri === "your_mongodb_connection_string_here") {
  console.error("Missing MONGO_URI. Add your MongoDB connection string to backend/.env before starting the server.");
  process.exit(1);
}

// MongoDB connection
mongoose.connect(mongoUri)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));