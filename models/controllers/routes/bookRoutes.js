const express = require("express");
const {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../bookController");

const router = express.Router();

// CRUD routes
router.post("/", createBook);       // Create book
router.get("/", getBooks);          // Get all books (with search/sort)
router.get("/:id", getBookById);    // Get single book by ID
router.put("/:id", updateBook);     // Update book
router.delete("/:id", deleteBook);  // Delete book

module.exports = router;
