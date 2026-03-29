/** @format */

import express from "express";
import { auth, isAdmin } from "../../middleware/auth.js";
import { addBook, deleteBook, getAllBooks, updateBook } from "./book.service.js";

const router = express.Router();
router.post("/", auth,isAdmin, addBook);
router.get("/", auth, getAllBooks);
router.put("/:id", auth,isAdmin, updateBook);
router.delete("/:id", auth,isAdmin, deleteBook);

export default router;
