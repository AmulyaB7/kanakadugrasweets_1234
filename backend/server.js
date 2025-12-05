require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Connect to DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/products", require("./routes/products"));

// Start server
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
