const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./db");

const bookRoutes = require("./models/controllers/routes/bookRoutes");
const authRoutes = require("./models/controllers/routes/authRoutes");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// Connect to DB then start server
connectDB().then(() => {
  app.use("/api/books", bookRoutes);
  app.use("/api/login", authRoutes);

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
});
