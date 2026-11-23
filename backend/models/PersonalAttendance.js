import mongoose from "mongoose";

const personalAttendanceSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
    lectureDate: { type: Date, required: true },
    lectureNumber: { type: Number, min: 1 },
    status: { type: String, enum: ["present", "absent", "cancelled", "not_marked"], default: "not_marked" },
    remarks: { type: String, trim: true, default: "" },
    lastUpdatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

personalAttendanceSchema.index({ student: 1, subject: 1, lectureDate: 1, lectureNumber: 1 }, { unique: true });

export default mongoose.model("PersonalAttendance", personalAttendanceSchema);
