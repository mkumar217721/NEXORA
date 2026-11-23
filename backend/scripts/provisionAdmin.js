import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "../models/User.js";

dotenv.config();

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const name = process.env.ADMIN_NAME?.trim();
const password = process.env.ADMIN_PASSWORD;

if (!email || !name || !password) {
  throw new Error("ADMIN_EMAIL, ADMIN_NAME, and ADMIN_PASSWORD are required for provisioning");
}

if (password.length < 12) {
  throw new Error("ADMIN_PASSWORD must be at least 12 characters");
}

await mongoose.connect(process.env.MONGO_URI);
const existing = await User.findOne({ email });

if (existing && existing.role === "admin") {
  throw new Error("An admin account with this email already exists");
}

if (existing) {
  existing.name = name;
  existing.password = await bcrypt.hash(password, 12);
  existing.role = "admin";
  existing.isActive = true;
  await existing.save();
} else {
  await User.create({
    name,
    email,
    password: await bcrypt.hash(password, 12),
    role: "admin",
    isActive: true,
  });
}

console.log(`Admin account provisioned for ${email}`);
await mongoose.disconnect();
