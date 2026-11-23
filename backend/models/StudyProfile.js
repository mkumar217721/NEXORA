import mongoose from "mongoose";

const studyProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, required: true },
    skills: [{ type: String, trim: true }],
    interests: [{ type: String, trim: true }],
    subjects: [{ type: String, trim: true }],
    bio: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("StudyProfile", studyProfileSchema);
