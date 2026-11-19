import express from "express";

import {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";
import checkCourseOwnership from "../middleware/courseOwnership.js";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// All course routes require login
router.use(protect);

// All logged-in users can view courses
router.get("/", getCourses);
router.get("/:id", getCourseById);

// Only Faculty and Admin can create courses
router.post(
  "/",
  authorizeRoles("faculty", "admin"),
  createCourse
);

// Only Faculty and Admin can update courses
router.put(
  "/:id",
  authorizeRoles("faculty", "admin"),
  updateCourse
);

// Only Faculty and Admin can delete courses
router.delete(
  "/:id",
  authorizeRoles("faculty", "admin"),
  deleteCourse
);

export default router;