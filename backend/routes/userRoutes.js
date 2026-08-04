import express from "express";
import { registerUser, loginUser, uploadResume } from "../controllers/userController.js";
import protect from "../middleware/auth.js";
import upload from "../middleware/multer.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/uploadResume", protect, upload.single("resume"), uploadResume);

export default router;