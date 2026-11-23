import mongoose from "mongoose";

const timetableEntrySchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
    day: { type: String, enum: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], required: true },
    startTime: { type: String, required: true, trim: true },
    endTime: { type: String, required: true, trim: true },
    room: { type: String, trim: true, default: "" },
    facultyName: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("TimetableEntry", timetableEntrySchema);
