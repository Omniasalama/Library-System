/** @format */

import express from "express";
import { auth } from "../../middleware/auth.js";
import { borrowBook, getTransction, returnBook } from "./transactions.service.js";

const router = express.Router();
router.post("/borrow", auth, borrowBook);
router.put("/return/:id", auth, returnBook);
router.get("/user", auth, getTransction);

export default router;
