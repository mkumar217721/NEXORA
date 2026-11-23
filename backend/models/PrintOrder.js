import mongoose from "mongoose";

const printOrderSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    fileUrl: { type: String, required: true, trim: true },
    color: { type: Boolean, default: false },
    duplex: { type: Boolean, default: false },
    copies: { type: Number, min: 1, max: 100, default: 1 },
    binding: { type: String, enum: ["none", "staple", "spiral"], default: "none" },
    estimatedPrice: { type: Number, min: 0, required: true },
    status: { type: String, enum: ["pending", "accepted", "processing", "ready", "completed", "cancelled"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("PrintOrder", printOrderSchema);
