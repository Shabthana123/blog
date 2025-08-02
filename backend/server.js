const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

// connect routes with server program
const postRoutes = require("./routes/posts");
const categoryRoutes = require("./routes/category");

const cors = require("cors");
const app = express();

const PORT = process.env.PORT || 8000;

// Middleware to parse JSON bodies from incoming requests
app.use(bodyParser.json());
app.use(cors());
// MongoDB connection
mongoose
  .connect("mongodb://localhost:27017/blog")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("DB connection error: ", err));

// use routes
app.use("/api/posts", postRoutes); // Middleware
app.use("/api/categories", categoryRoutes); // Middleware

// to run this server, use the command: node backend/server.js
// to run this server
app.listen(PORT, () => console.log(`Server Running on Port ${PORT}`));
