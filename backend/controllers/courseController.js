
import mongoose from "mongoose";
import Course from "../models/Course.js";

// CREATE COURSE
export const createCourse = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      instructor,
      thumbnail,
      level,
      duration,
    } = req.body;

    if (!title || !description || !category || !instructor) {
      return res.status(400).json({
        success: false,
        message: "Title, description, category and instructor are required",
      });
    }

    if (!mongoose.isValidObjectId(instructor)) {
      return res.status(400).json({
        success: false,
        message: "Invalid instructor ID",
      });
    }

    const course = await Course.create({
      title,
      description,
      category,
      instructor,
      thumbnail,
      level,
      duration,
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
      .populate("instructor", "name email");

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

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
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
