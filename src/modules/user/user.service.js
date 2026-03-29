/** @format */

import express from "express";
import bcrypt from "bcrypt";
import { userModel } from "../../database/model/user.model.js";
import { generateToken } from "../../middleware/auth.js";
const router = express.Router();

// Register
export const register = async (req, res) => {
  try {
    const { email, password, name, role } = req.body;
    const existing = await userModel.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email exists" });
    const hashed = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      email,
      password: hashed,
      name,
      role,
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });
    const token = generateToken(user);
    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Profile
export const getprofile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default router;
