import express from "express";
import dotenv from "dotenv";
import cors from "cors";  // ✅ add this
import connectDB from "../src/config/db.js";
import authRoutes from "../src/routes/authRoutes.js";
import userRoutes from "../src/routes/userRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import commentRoutes from "../src/routes/commentRoutes.js";










dotenv.config();
connectDB();

const app = express();

// ✅ Allow frontend (React) to talk to backend (Express)
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes); 
app.use("/api/comments", commentRoutes);
app.use("/uploads", express.static("uploads"));





// Test route
app.get("/", (req, res) => {
  res.send("Samdevblog backend is running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  
});
