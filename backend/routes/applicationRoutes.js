import express from "express";
import { applyToJob, getMyApplications } from "../controllers/applicationController.js";
import protect from "../middleware/auth.js";

const router = express.Router();

router.post("/apply/:jobId", protect, applyToJob);
router.get("/my", protect, getMyApplications);

export default router;