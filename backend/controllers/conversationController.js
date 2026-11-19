
import mongoose from "mongoose";
import Course from "../models/Course.js";
import User from "../models/User.js";

// CREATE COURSE
export const createCourse = async (req, res, next) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, description and category are required",
      });
    }

    // Faculty can only assign themselves as instructor
    let instructor = req.user._id;

    // Admin can assign an active faculty or admin
    if (req.user.role === "admin" && req.body.instructor) {
      if (!mongoose.isValidObjectId(req.body.instructor)) {
        return res.status(400).json({
          success: false,
          message: "Invalid instructor ID",
        });
      }

      const instructorUser = await User.findById(req.body.instructor);

      if (
        !instructorUser ||
        !instructorUser.isActive ||
        !["faculty", "admin"].includes(instructorUser.role)
      ) {
        return res.status(400).json({
          success: false,
          message: "Valid active faculty or admin account required",
        });
      }

      instructor = instructorUser._id;
    }

    const course = await Course.create({
      title,
      description,
      category,
      instructor,
      thumbnail: req.body.thumbnail || "",
      level: req.body.level || "beginner",
      duration: req.body.duration || 0,
      isPublished: req.body.isPublished || false,
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL COURSES
export const getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find()
      .populate("instructor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE COURSE
export const getCourseById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    const course = await Course.findById(req.params.id)
      .populate("instructor", "name email");

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE COURSE
export const updateCourse = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "category",
      "thumbnail",
      "level",
      "duration",
      "isPublished",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    ).populate("instructor", "name email");

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE COURSE
export const deleteCourse = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
