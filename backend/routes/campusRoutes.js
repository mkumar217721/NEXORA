import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import {
  markAttendance, getAttendance, createResource, getResources, createAssignment, getAssignments, submitAssignment,
  createAnnouncement, getAnnouncements, createPrintOrder, getPrintOrders, updatePrintOrder,
  upsertStudyProfile, findStudyPartners, createHackathon, getHackathons, createTeam, joinTeam,
} from "../controllers/campusController.js";

const router = express.Router();
router.use(protect);

router.get("/attendance", getAttendance);
router.post("/attendance", authorizeRoles("faculty", "admin"), markAttendance);
router.get("/resources", getResources);
router.post("/resources", authorizeRoles("faculty", "admin"), createResource);
router.get("/assignments", getAssignments);
router.post("/assignments", authorizeRoles("faculty", "admin"), createAssignment);
router.post("/assignments/:id/submissions", authorizeRoles("student"), submitAssignment);
router.get("/announcements", getAnnouncements);
router.post("/announcements", authorizeRoles("faculty", "admin"), createAnnouncement);
router.get("/print-orders", getPrintOrders);
router.post("/print-orders", authorizeRoles("student"), createPrintOrder);
router.patch("/print-orders/:id", authorizeRoles("admin"), updatePrintOrder);
router.put("/study-profile", authorizeRoles("student"), upsertStudyProfile);
router.get("/study-partners", authorizeRoles("student"), findStudyPartners);
router.get("/hackathons", getHackathons);
router.post("/hackathons", authorizeRoles("admin", "faculty"), createHackathon);
router.post("/hackathons/:id/teams", authorizeRoles("student"), createTeam);
router.post("/hackathons/:hackathonId/teams/:teamId/join", authorizeRoles("student"), joinTeam);

export default router;
