/** @format */
import express from "express";
import { transactionModel } from "../../database/model/transaction.model.js";
import { bookModel } from "../../database/model/book.model.js";
const router = express.Router();

// Borrow
export const borrowBook= async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;
    const book = await bookModel.findById(bookId);
    if (!book || book.isDeleted) {
      return res.status(404).json({ message: "Book is currently unavailable or doesn't exist." });
    }
    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: "No copies left to borrow." });
    }
    const newTransaction = await transactionModel.create({
      userId,
      bookId,
      status: "borrowed"
    });
    const updatedBook = await bookModel.findByIdAndUpdate(
      bookId,
      { $inc: { availableCopies: -1 } },
      { new: true }
    );
    if (updatedBook.availableCopies === 0) {
      updatedBook.isDeleted = true;
      await updatedBook.save();
    }
    res.status(201).json({ 
      message: "Book borrowed successfully", 
      transaction: newTransaction,
      remainingCopies: updatedBook.availableCopies,
      status: updatedBook.isDeleted ? "Book is now out of stock (Soft Deleted)" : "Available"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Return 
export const returnBook =async (req, res) => {
  try {
    const transaction = await transactionModel.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Not found" });
    const isOwner = transaction.userId.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin)
      return res.status(403).json({ message: "Unauthorized" });
    if (transaction.status === "returned") {
      return res.status(400).json({ message: "Book already returned" });
    }
    transaction.status = "returned";
    transaction.returnDate = new Date();
    await transaction.save();
    await bookModel.findByIdAndUpdate(transaction.bookId, {
      $inc: { availableCopies: 1 },
      $set: { isDeleted: false } 
    });
    res.json({ message: "Returned successfully and book is now available" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// My Transactions
export const getTransction=async (req, res) => {
  const transactions = await transactionModel
    .find({ userId: req.user.id })
    .populate("bookId");
  res.json(transactions);
};
   

export default router;
