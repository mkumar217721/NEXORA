import mongoose from "mongoose";

const academicResourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    semester: { type: String, required: true, trim: true },
    category: { type: String, enum: ["notes", "pyq", "syllabus", "other"], default: "notes" },
    url: { type: String, required: true, trim: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("AcademicResource", academicResourceSchema);
