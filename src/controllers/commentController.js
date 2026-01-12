// src/controllers/commentController.js

import Comment from "../models/CommentModel.js";

// ✅ Add Comment 
export const addComment = async (req, res) => {
  try {
    const { postId, content } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!postId || !content) {
      return res.status(400).json({ message: "Post ID and content are required" });
    }

    const comment = await Comment.create({
      postId,
      userId: req.user._id,
      content,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: "Error adding comment", error: error.message });
  }
};

// ✅ Get Comments
export const getComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await Comment.find({ postId }).populate("userId", "firstName lastName");
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching comments", error: error.message });
  }
};
