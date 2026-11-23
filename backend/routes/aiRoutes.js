import express from "express";
import protect from "../middleware/authMiddleware.js";
import { chatWithAi } from "../controllers/aiController.js";

const router = express.Router();
router.use(protect);
router.post("/chat", chatWithAi);

export default router;
