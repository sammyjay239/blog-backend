import express from "express";
import { addComment, getComments } from "../controllers/commentController.js";
import authMiddleware from "../middleware/auth.js";
// import commentController from "../controllers/commentController.js";
// const { addComment, getComments } = commentController;



const router = express.Router();

router.post("/comment", authMiddleware, addComment);
router.get("/:postId", getComments);

export default router;
