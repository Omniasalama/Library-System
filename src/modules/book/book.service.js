/** @format */
import express from "express";
import { bookModel } from "../../database/model/book.model.js";
const router = express.Router();

// Add books 
export const addBook= async (req, res) => {
  try {
    const { title, author, publishedYear, availableCopies } = req.body;
    if (!title || !author || !publishedYear) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const newBook = await bookModel.create({
      title,
      author,
      publishedYear,
      availableCopies: availableCopies || 1,
    });
    res.status(201).json({ message: "Book added", book: newBook });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get all books 
export const getAllBooks= async (req, res) => {
  try {
    const books = await bookModel.find({ 
      isDeleted: false, 
      availableCopies: { $gt: 0 } 
    });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Update book 
export const updateBook= async (req, res) => {
  try {
    const updatedBook = await bookModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    if (!updatedBook)
      return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book updated", book: updatedBook });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete book 
export const deleteBook= async (req, res) => {
  try {
    const deletedBook = await bookModel.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true },
    );
    if (!deletedBook)
      return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default router;