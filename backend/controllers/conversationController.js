
import mongoose from "mongoose";
import Conversation from "../models/Conversation.js";

// CREATE CONVERSATION
export const createConversation = async (req, res, next) => {
  try {
    const { user, title } = req.body;

    if (!user || !mongoose.isValidObjectId(user)) {
      return res.status(400).json({
        success: false,
        message: "Valid user ID is required",
      });
    }

    const conversation = await Conversation.create({
      user,
      title: title || "New Conversation",
      messages: [],
    });

    res.status(201).json({
      success: true,
      message: "Conversation created successfully",
      data: conversation,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL CONVERSATIONS
export const getConversations = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.user) {
      if (!mongoose.isValidObjectId(req.query.user)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      filter.user = req.query.user;
    }

    const conversations = await Conversation.find(filter)
      .populate("user", "name email")
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: conversations.length,
      data: conversations,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE CONVERSATION
export const getConversationById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID",
      });
    }

    const conversation = await Conversation.findById(req.params.id)
      .populate("user", "name email");

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    res.status(200).json({
      success: true,
      data: conversation,
    });
  } catch (error) {
    next(error);
  }
};

// ADD MESSAGE TO CONVERSATION
export const addMessage = async (req, res, next) => {
  try {
    const { role, content } = req.body;

    if (!["user", "assistant"].includes(role) || !content?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Valid role and message content are required",
      });
    }

    const conversation = await Conversation.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          messages: { role, content: content.trim() },
        },
      },
      { new: true, runValidators: true }
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message added successfully",
      data: conversation,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE CONVERSATION
export const updateConversation = async (req, res, next) => {
  try {
    const updates = {};

    if (req.body.title !== undefined) {
      updates.title = req.body.title;
    }

    if (req.body.isArchived !== undefined) {
      updates.isArchived = req.body.isArchived;
    }

    const conversation = await Conversation.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Conversation updated successfully",
      data: conversation,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE CONVERSATION
export const deleteConversation = async (req, res, next) => {
  try {
    const conversation = await Conversation.findByIdAndDelete(req.params.id);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Conversation deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
