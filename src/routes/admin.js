import express from "express";
import User from "../models/User.js";
import { auth, admin } from "../middleware/auth.js";

const router = express.Router();

// Get all users (admin only)
router.get("/users", auth, admin, async (req, res) => {
  try {
    const users = await User.find({}, "-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete a user (admin only)
router.delete("/users/:id", auth, admin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
