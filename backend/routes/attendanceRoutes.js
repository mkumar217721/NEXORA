import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import {
  getAcademicProfile, updateAcademicProfile, listSubjects, createSubject,
  getPersonalAttendance, upsertPersonalAttendance, getOfficialAttendance,
  markOfficialAttendance, correctOfficialAttendance, getTimetable,
  createTimetableEntry, deleteTimetableEntry, getBunkwell,
  getAttendanceCalendar,
} from "../controllers/attendanceController.js";

const router = express.Router();
router.use(protect);
router.get("/profile", getAcademicProfile);
router.patch("/profile", updateAcademicProfile);
router.get("/subjects", listSubjects);
router.post("/subjects", authorizeRoles("faculty", "admin"), createSubject);
router.get("/personal", authorizeRoles("student"), getPersonalAttendance);
router.put("/personal", authorizeRoles("student"), upsertPersonalAttendance);
router.get("/official", getOfficialAttendance);
router.post("/official/bulk", authorizeRoles("faculty", "admin"), markOfficialAttendance);
router.patch("/official/:id", authorizeRoles("faculty", "admin"), correctOfficialAttendance);
router.get("/timetable", authorizeRoles("student"), getTimetable);
router.post("/timetable", authorizeRoles("student"), createTimetableEntry);
router.delete("/timetable/:id", authorizeRoles("student"), deleteTimetableEntry);
router.get("/bunkwell/:subjectId", authorizeRoles("student"), getBunkwell);
router.get("/calendar", authorizeRoles("student"), getAttendanceCalendar);

export default router;
