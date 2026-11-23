import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    dueDate: { type: Date, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    submissions: [
      {
        student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        url: { type: String, required: true, trim: true },
        submittedAt: { type: Date, default: Date.now },
        feedback: { type: String, default: "" },
        status: { type: String, enum: ["submitted", "reviewed"], default: "submitted" },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Assignment", assignmentSchema);
