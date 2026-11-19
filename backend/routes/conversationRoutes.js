import express from "express";

import {
  createConversation,
  getConversations,
  getConversationById,
  addMessage,
  updateConversation,
  deleteConversation,
} from "../controllers/conversationController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All conversation routes require authentication
router.use(protect);

router.post("/", createConversation);
router.get("/", getConversations);
router.get("/:id", getConversationById);
router.post("/:id/messages", addMessage);
router.put("/:id", updateConversation);
router.delete("/:id", deleteConversation);

export default router;
