import express from "express";
import {
    viewPatientHealthStatus,
    viewPatientMedicalHistory,
    updatePatientMedicineSchedule,
    viewAllAssignedPatients,
    createHealthReport,
    getDoctorShifts,
    getDoctorTasks,
    updateDoctorProfile
} from "../controllers/doctorController.js";
import { protect, authorize } from '../utils/authMiddleware.js';

const router = express.Router();

// Protect all routes for doctors
router.use(protect);
router.use(authorize('Doctor'));

// Patient management routes
router.get("/doctors/:doctorId/assigned-patients", viewAllAssignedPatients);
router.get("/doctors/:doctorId/patients/:patientId/health-status", viewPatientHealthStatus);
router.get("/doctors/:doctorId/patients/:patientId/medical-history", viewPatientMedicalHistory);
router.put("/doctors/:doctorId/patients/:patientId/medicine-schedule", updatePatientMedicineSchedule);
router.post("/doctors/:doctorId/patients/:patientId/health-report", createHealthReport);

// Tasks and shifts routes
router.get("/doctors/:doctorId/shifts", getDoctorShifts);
router.get("/doctors/:doctorId/tasks", getDoctorTasks);

// Profile routes
router.put("/doctors/:doctorId/profile", updateDoctorProfile);

export default router;
