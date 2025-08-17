import express from "express";
import {
    // Core patient functions
    getPatientProfile,
    updatePatientProfile,
    getMedicalHistory,
    getHealthReports,
    createAppointment,
    getAppointments,
    cancelAppointment,
    submitFeedback,
    getFeedbackHistory,
    getHospitalInfo,
    
    // Existing functions
    getAvailableICUs,
    updateMedicalHistory,
    rateHospital,
    getMedicineSchedule,
    getTotalFees,
    reserveICU,
    freeICU,
    reserveVisitorRoom,
    reserveKidsArea,
    getUserReservedServices,
} from "../controllers/patientController.js";
import { protect, authorize } from '../utils/authMiddleware.js';

const router = express.Router();

// Protect all routes
router.use(protect);
router.use(authorize('Patient'));

// Profile Management
router.get('/patients/:id/profile', getPatientProfile);
router.put('/patients/:id/profile', updatePatientProfile);

// Medical History & Reports
router.get('/patients/:id/medical-history', getMedicalHistory);
router.get('/patients/:id/health-reports', getHealthReports);

// Appointments
router.post('/patients/:id/appointments', createAppointment);
router.get('/patients/:id/appointments', getAppointments);
router.delete('/patients/:id/appointments/:appointmentId', cancelAppointment);

// Feedback
router.post('/patients/:id/feedback', submitFeedback);
router.get('/patients/:id/feedback', getFeedbackHistory);

// Hospital Info
router.get('/patients/:id/hospital', getHospitalInfo);

// Legacy routes
router.put("/medical-history", updateMedicalHistory);
router.post("/rate-hospital", rateHospital);
router.get("/medicine-schedule/:userId", getMedicineSchedule);
router.get("/total-fees/:userId", getTotalFees);

// ICU Management
router.post("/reserve-icu", reserveICU);
router.post("/free-icu", freeICU);
router.get("/get-available-icus", getAvailableICUs);

// Room Reservations
router.post("/reserve-visitor-room", reserveVisitorRoom);
router.post("/reserve-kids-area", reserveKidsArea);
router.get("/reserved-services/:userId", getUserReservedServices);

export default router;
