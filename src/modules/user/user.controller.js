/** @format */

import express from "express";
import { auth } from "../../middleware/auth.js";
import { getprofile, login, register } from "./user.service.js";

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.get("/profile", auth, getprofile);
export default router;
