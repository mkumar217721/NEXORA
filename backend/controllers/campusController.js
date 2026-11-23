import mongoose from "mongoose";
import Attendance from "../models/Attendance.js";
import AcademicResource from "../models/AcademicResource.js";
import Assignment from "../models/Assignment.js";
import Announcement from "../models/Announcement.js";
import PrintOrder from "../models/PrintOrder.js";
import StudyProfile from "../models/StudyProfile.js";
import Hackathon from "../models/Hackathon.js";

const invalidId = (id) => !mongoose.isValidObjectId(id);
const isSafeHttpUrl = (value) => {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
};

export const markAttendance = async (req, res, next) => {
  try {
    const { student, subject, sessionDate, status } = req.body;
    if (!student || !subject || !sessionDate || !["present", "absent"].includes(status)) {
      return res.status(400).json({ success: false, message: "Student, subject, sessionDate and valid status are required" });
    }
    const record = await Attendance.create({ student, subject, sessionDate, status, markedBy: req.user._id });
    res.status(201).json({ success: true, data: record });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "Attendance already exists for this session" });
    next(error);
  }
};

export const getAttendance = async (req, res, next) => {
  try {
    const filter = req.user.role === "student" ? { student: req.user._id } : {};
    if (req.query.student && req.user.role !== "student") filter.student = req.query.student;
    const records = await Attendance.find(filter).populate("student", "name email").sort({ sessionDate: -1 });
    const summary = records.reduce((result, item) => {
      const key = item.subject;
      result[key] ||= { total: 0, attended: 0 };
      result[key].total += 1;
      if (item.status === "present") result[key].attended += 1;
      return result;
    }, {});
    res.json({ success: true, data: records, summary });
  } catch (error) {
    next(error);
  }
};

export const createResource = async (req, res, next) => {
  try {
    if (!isSafeHttpUrl(req.body.url)) {
      return res.status(400).json({ success: false, message: "Resource URL must use http or https" });
    }
    const resource = await AcademicResource.create({ ...req.body, uploadedBy: req.user._id });
    res.status(201).json({ success: true, data: resource });
  } catch (error) { next(error); }
};

export const getResources = async (req, res, next) => {
  try {
    const filter = {};
    ["subject", "semester", "category"].forEach((key) => { if (req.query[key]) filter[key] = req.query[key]; });
    const resources = await AcademicResource.find(filter).populate("uploadedBy", "name").sort({ createdAt: -1 });
    res.json({ success: true, data: resources });
  } catch (error) { next(error); }
};

export const createAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: assignment });
  } catch (error) { next(error); }
};

export const getAssignments = async (req, res, next) => {
  try {
    const assignments = await Assignment.find().select("-submissions").populate("createdBy", "name").sort({ dueDate: 1 });
    res.json({ success: true, data: assignments });
  } catch (error) { next(error); }
};

export const submitAssignment = async (req, res, next) => {
  try {
    if (invalidId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid assignment ID" });
    const assignment = await Assignment.findOneAndUpdate(
      { _id: req.params.id, "submissions.student": { $ne: req.user._id } },
      { $push: { submissions: { student: req.user._id, url: req.body.url } } },
      { new: true, runValidators: true }
    );
    if (!assignment) return res.status(409).json({ success: false, message: "Assignment not found or already submitted" });
    res.status(201).json({ success: true, data: assignment });
  } catch (error) { next(error); }
};

export const createAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.create({ ...req.body, publishedBy: req.user._id });
    res.status(201).json({ success: true, data: announcement });
  } catch (error) { next(error); }
};

export const getAnnouncements = async (req, res, next) => {
  try {
    const announcements = await Announcement.find({ $or: [{ expiresAt: { $exists: false } }, { expiresAt: { $gt: new Date() } }] })
      .populate("publishedBy", "name role").sort({ createdAt: -1 });
    res.json({ success: true, data: announcements });
  } catch (error) { next(error); }
};

export const createPrintOrder = async (req, res, next) => {
  try {
    const { fileUrl, color, duplex, copies, binding } = req.body;
    const pages = Number(copies || 1);
    const estimatedPrice = pages * (color ? 5 : 2) * (duplex ? 0.8 : 1) + (binding === "spiral" ? 30 : binding === "staple" ? 5 : 0);
    const order = await PrintOrder.create({ student: req.user._id, fileUrl, color, duplex, copies: pages, binding, estimatedPrice });
    res.status(201).json({ success: true, data: order });
  } catch (error) { next(error); }
};

export const getPrintOrders = async (req, res, next) => {
  try {
    const filter = req.user.role === "student" ? { student: req.user._id } : {};
    const orders = await PrintOrder.find(filter).populate("student", "name email").sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) { next(error); }
};

export const updatePrintOrder = async (req, res, next) => {
  try {
    if (!["pending", "accepted", "processing", "ready", "completed", "cancelled"].includes(req.body.status)) {
      return res.status(400).json({ success: false, message: "Invalid order status" });
    }
    const order = await PrintOrder.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ success: false, message: "Print order not found" });
    res.json({ success: true, data: order });
  } catch (error) { next(error); }
};

export const upsertStudyProfile = async (req, res, next) => {
  try {
    const profile = await StudyProfile.findOneAndUpdate({ user: req.user._id }, { ...req.body, user: req.user._id }, { new: true, upsert: true, runValidators: true });
    res.json({ success: true, data: profile });
  } catch (error) { next(error); }
};

export const findStudyPartners = async (req, res, next) => {
  try {
    const profile = await StudyProfile.findOne({ user: req.user._id });
    const profiles = await StudyProfile.find({ user: { $ne: req.user._id } }).populate("user", "name email role");
    const ranked = profiles.map((item) => {
      const own = new Set([...(profile?.skills || []), ...(profile?.interests || []), ...(profile?.subjects || [])].map((value) => value.toLowerCase()));
      const matches = [...item.skills, ...item.interests, ...item.subjects].filter((value) => own.has(value.toLowerCase())).length;
      return { ...item.toObject(), matchScore: matches };
    }).sort((a, b) => b.matchScore - a.matchScore);
    res.json({ success: true, data: ranked });
  } catch (error) { next(error); }
};

export const createHackathon = async (req, res, next) => {
  try {
    const hackathon = await Hackathon.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: hackathon });
  } catch (error) { next(error); }
};

export const getHackathons = async (req, res, next) => {
  try {
    const hackathons = await Hackathon.find().populate("createdBy", "name").populate("teams.leader", "name").sort({ deadline: 1 });
    res.json({ success: true, data: hackathons });
  } catch (error) { next(error); }
};

export const createTeam = async (req, res, next) => {
  try {
    const hackathon = await Hackathon.findById(req.params.id);
    if (!hackathon) return res.status(404).json({ success: false, message: "Hackathon not found" });
    hackathon.teams.push({ name: req.body.name, leader: req.user._id, members: [req.user._id], maxMembers: req.body.maxMembers });
    await hackathon.save();
    res.status(201).json({ success: true, data: hackathon });
  } catch (error) { next(error); }
};

export const joinTeam = async (req, res, next) => {
  try {
    const hackathon = await Hackathon.findOne({ _id: req.params.hackathonId, "teams._id": req.params.teamId });
    if (!hackathon) return res.status(404).json({ success: false, message: "Team not found" });
    const team = hackathon.teams.id(req.params.teamId);
    if (team.members.some((member) => member.toString() === req.user._id.toString())) return res.status(409).json({ success: false, message: "Already a team member" });
    if (team.members.length >= team.maxMembers) return res.status(409).json({ success: false, message: "Team is full" });
    team.members.push(req.user._id);
    await hackathon.save();
    res.json({ success: true, data: hackathon });
  } catch (error) { next(error); }
};
