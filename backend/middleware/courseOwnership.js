import mongoose from "mongoose";
import Course from "../models/Course.js";

const checkCourseOwnership = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // Admin can manage every course
    if (req.user.role === "admin") {
      return next();
    }

    // Faculty can manage only their own courses
    if (
      req.user.role === "faculty" &&
      course.instructor.toString() === req.user._id.toString()
    ) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "You can only manage your own courses",
    });
  } catch (error) {
    next(error);
  }
};

export default checkCourseOwnership;