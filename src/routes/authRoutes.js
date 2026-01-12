import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { signupUser, loginUser } from "../controllers/authController.js";

const router = express.Router();

// POST /api/auth/signup
router.post("/signup", upload.single("profileImage"), signupUser);


// router.post("/signup", signupUser);
router.post("/login", loginUser);

export default router;
