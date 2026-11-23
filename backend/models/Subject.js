import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, trim: true, uppercase: true },
    name: { type: String, required: true, trim: true },
    department: { type: String, trim: true, default: "" },
    semester: { type: String, trim: true, default: "" },
    credits: { type: Number, min: 0, default: 0 },
    targetAttendance: { type: Number, min: 1, max: 100, default: 75 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

subjectSchema.index({ code: 1 }, { unique: true });

export default mongoose.model("Subject", subjectSchema);
