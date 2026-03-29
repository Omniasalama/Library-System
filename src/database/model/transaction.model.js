/** @format */

import mongoose from "mongoose";

export const transactionSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: true,
  },
  borrowDate: {
    type: Date,
    default: Date.now,
  },
  returnDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ["borrowed", "returned"],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const transactionModel = mongoose.model(
  "Transaction",
  transactionSchema,
);
