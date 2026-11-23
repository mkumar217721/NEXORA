
import express from "express";

import {
  signup,
  login,
  getMe,
  updateMe,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public authentication routes
router.post("/signup", signup);
router.post("/login", login);

// Protected user routes
router.get("/me", protect, getMe);
router.patch("/me", protect, updateMe);

// Role-based access control routes
router.get("/student", protect, authorizeRoles("student"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student access granted",
  });
});

router.get(
  "/faculty",
  protect,
  authorizeRoles("faculty", "admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Faculty access granted",
    });
  }
);

router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Admin access granted",
  });
});

export default router;
