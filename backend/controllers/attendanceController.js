import mongoose from "mongoose";
import Subject from "../models/Subject.js";
import PersonalAttendance from "../models/PersonalAttendance.js";
import OfficialAttendance from "../models/OfficialAttendance.js";
import TimetableEntry from "../models/TimetableEntry.js";
import User from "../models/User.js";

const validId = (id) => mongoose.isValidObjectId(id);
const attended = (status) => ["present", "late", "excused"].includes(status);

const buildSummary = (records, target = 75) => {
  const total = records.filter((record) => record.status !== "cancelled" && record.status !== "not_marked").length;
  const present = records.filter((record) => attended(record.status)).length;
  const percentage = total ? (present / total) * 100 : null;
  const required = percentage !== null && percentage < target
    ? Math.max(0, Math.ceil((target * total - 100 * present) / (100 - target)))
    : 0;
  const safeBunks = percentage !== null ? Math.max(0, Math.floor((100 * present / target) - total)) : 0;
  return { total, present, absent: Math.max(0, total - present), percentage, target, requiredToReachTarget: required, safeBunks };
};

export const getAcademicProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("academicProfile");
    res.json({ success: true, data: user.academicProfile });
  } catch (error) { next(error); }
};

export const updateAcademicProfile = async (req, res, next) => {
  try {
    const allowed = ["college", "program", "department", "branch", "academicYear", "semester", "section", "academicSession"];
    const academicProfile = {};
    allowed.forEach((key) => { if (req.body[key] !== undefined) academicProfile[key] = String(req.body[key]).trim(); });
    const user = await User.findByIdAndUpdate(req.user._id, { academicProfile }, { new: true, runValidators: true }).select("academicProfile");
    res.json({ success: true, data: user.academicProfile });
  } catch (error) { next(error); }
};

export const listSubjects = async (req, res, next) => {
  try {
    const filter = {};
    ["department", "semester"].forEach((key) => { if (req.query[key]) filter[key] = req.query[key]; });
    if (req.query.search) filter.$or = [{ name: new RegExp(req.query.search, "i") }, { code: new RegExp(req.query.search, "i") }];
    res.json({ success: true, data: await Subject.find(filter).populate("createdBy", "name").sort({ name: 1 }) });
  } catch (error) { next(error); }
};

export const createSubject = async (req, res, next) => {
  try {
    const subject = await Subject.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: subject });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "Subject code already exists" });
    next(error);
  }
};

export const getPersonalAttendance = async (req, res, next) => {
  try {
    const records = await PersonalAttendance.find({ student: req.user._id }).populate("subject", "code name targetAttendance").sort({ lectureDate: -1 });
    const grouped = records.reduce((result, record) => {
      const key = record.subject._id.toString();
      result[key] ||= { subject: record.subject, records: [] };
      result[key].records.push(record);
      return result;
    }, {});
    const analytics = Object.values(grouped).map((item) => ({ ...item, summary: buildSummary(item.records, item.subject.targetAttendance) }));
    res.json({ success: true, data: records, analytics });
  } catch (error) { next(error); }
};

export const upsertPersonalAttendance = async (req, res, next) => {
  try {
    const { subject, lectureDate, lectureNumber, status, remarks } = req.body;
    if (!validId(subject) || !lectureDate || !["present", "absent", "cancelled", "not_marked"].includes(status)) {
      return res.status(400).json({ success: false, message: "Subject, date and valid attendance status are required" });
    }
    const record = await PersonalAttendance.findOneAndUpdate(
      { student: req.user._id, subject, lectureDate: new Date(lectureDate), lectureNumber: lectureNumber || null },
      { status, remarks, lastUpdatedBy: req.user._id },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).populate("subject", "code name targetAttendance");
    res.status(200).json({ success: true, data: record });
  } catch (error) { next(error); }
};

export const getOfficialAttendance = async (req, res, next) => {
  try {
    const filter = req.user.role === "student" ? { student: req.user._id } : {};
    if (req.query.student && req.user.role !== "student") filter.student = req.query.student;
    if (req.query.subject) filter.subject = req.query.subject;
    const records = await OfficialAttendance.find(filter).populate("subject", "code name targetAttendance").populate("student", "name email").sort({ sessionDate: -1 });
    res.json({ success: true, data: records });
  } catch (error) { next(error); }
};

export const markOfficialAttendance = async (req, res, next) => {
  try {
    const { subject, sessionDate, records } = req.body;
    if (!validId(subject) || !sessionDate || !Array.isArray(records) || !records.length) {
      return res.status(400).json({ success: false, message: "Subject, session date and student records are required" });
    }
    const operations = records.map((record) => ({
      updateOne: {
        filter: { student: record.student, subject, sessionDate: new Date(sessionDate) },
        update: { $set: { status: record.status, markedBy: req.user._id } },
        upsert: true,
      },
    }));
    await OfficialAttendance.bulkWrite(operations);
    res.status(201).json({ success: true, count: records.length });
  } catch (error) { next(error); }
};

export const correctOfficialAttendance = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid attendance ID" });
    const record = await OfficialAttendance.findByIdAndUpdate(req.params.id, { status: req.body.status, modifiedBy: req.user._id, correctionReason: req.body.correctionReason || "" }, { new: true, runValidators: true });
    if (!record) return res.status(404).json({ success: false, message: "Official attendance record not found" });
    res.json({ success: true, data: record });
  } catch (error) { next(error); }
};

export const getTimetable = async (req, res, next) => {
  try {
    res.json({ success: true, data: await TimetableEntry.find({ student: req.user._id }).populate("subject", "code name").sort({ day: 1, startTime: 1 }) });
  } catch (error) { next(error); }
};

export const createTimetableEntry = async (req, res, next) => {
  try {
    const entry = await TimetableEntry.create({ ...req.body, student: req.user._id });
    res.status(201).json({ success: true, data: entry });
  } catch (error) { next(error); }
};

export const deleteTimetableEntry = async (req, res, next) => {
  try {
    const entry = await TimetableEntry.findOneAndDelete({ _id: req.params.id, student: req.user._id });
    if (!entry) return res.status(404).json({ success: false, message: "Timetable entry not found" });
    res.json({ success: true, message: "Timetable entry removed" });
  } catch (error) { next(error); }
};

export const getBunkwell = async (req, res, next) => {
  try {
    if (!validId(req.params.subjectId)) return res.status(400).json({ success: false, message: "Invalid subject ID" });
    const subject = await Subject.findById(req.params.subjectId);
    if (!subject) return res.status(404).json({ success: false, message: "Subject not found" });
    const records = await PersonalAttendance.find({ student: req.user._id, subject: subject._id });
    const target = Math.min(99.99, Math.max(1, Number(req.query.target || subject.targetAttendance || 75)));
    const summary = buildSummary(records, target);
    const projection = (attend, miss) => {
      const total = summary.total + attend + miss;
      return total ? ((summary.present + attend) / total) * 100 : null;
    };

    res.json({
      success: true,
      data: {
        subject,
        summary,
        target,
        available: summary.total > 0,
        projections: {
          attendThree: projection(3, 0),
          missTwo: projection(0, 2),
        },
      },
    });
  } catch (error) { next(error); }
};

export const getAttendanceCalendar = async (req, res, next) => {
  try {
    const start = req.query.start ? new Date(req.query.start) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const end = req.query.end ? new Date(req.query.end) : new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0, 23, 59, 59);
    const subjectFilter = req.query.subject && validId(req.query.subject) ? { subject: req.query.subject } : {};
    const [personal, official] = await Promise.all([
      PersonalAttendance.find({ student: req.user._id, lectureDate: { $gte: start, $lte: end }, ...subjectFilter }).populate("subject", "code name"),
      OfficialAttendance.find({ student: req.user._id, sessionDate: { $gte: start, $lte: end }, ...subjectFilter }).populate("subject", "code name"),
    ]);
    res.json({ success: true, data: { personal, official, start, end } });
  } catch (error) {
    next(error);
  }
};
