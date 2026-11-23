import mongoose from "mongoose";

const officialAttendanceSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
    sessionDate: { type: Date, required: true },
    status: { type: String, enum: ["present", "absent", "late", "excused"], required: true },
    markedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    modifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    correctionReason: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

officialAttendanceSchema.index({ student: 1, subject: 1, sessionDate: 1 }, { unique: true });

export default mongoose.model("OfficialAttendance", officialAttendanceSchema);
