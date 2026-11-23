
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
    },

    role: {
      type: String,
      enum: ["student", "faculty", "admin"],
      default: "student",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    academicProfile: {
      college: { type: String, trim: true, default: "" },
      program: { type: String, trim: true, default: "" },
      department: { type: String, trim: true, default: "" },
      branch: { type: String, trim: true, default: "" },
      academicYear: { type: String, trim: true, default: "" },
      semester: { type: String, trim: true, default: "" },
      section: { type: String, trim: true, default: "" },
      academicSession: { type: String, trim: true, default: "" },
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;
