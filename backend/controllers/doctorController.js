import User from "../models/userModel.js";
import HealthReport from "../models/healthReportModel.js";
import Task from "../models/taskModel.js";
import { asyncHandler } from '../utils/errorHandler.js';

// View all assigned patients
export const viewAllAssignedPatients = asyncHandler(async (req, res) => {
    const { doctorId } = req.params;

    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== "Doctor") {
        return res.status(403).json({ 
            success: false,
            message: "Unauthorized: Only doctors can access this information." 
        });
    }

    const assignedPatients = await User.find(
        { assignedDoctor: doctorId },
        "userName firstName lastName currentCondition admissionDate medicalHistory gender medicineSchedule"
    );

    if (!assignedPatients || assignedPatients.length === 0) {
        return res.status(404).json({ 
            success: false,
            message: "No patients assigned to this doctor." 
        });
    }

    res.status(200).json({
        success: true,
        message: "Patients retrieved successfully",
        data: assignedPatients
    });
});

// View patient's health status
export const viewPatientHealthStatus = asyncHandler(async (req, res) => {
    const { doctorId, patientId } = req.params;

    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== "Doctor") {
        return res.status(403).json({ 
            success: false,
            message: "Unauthorized: Only doctors can access this information." 
        });
    }

    const patient = await User.findById(patientId).populate("assignedDoctor", "userName");
    if (!patient) {
        return res.status(404).json({ 
            success: false,
            message: "Patient not found." 
        });
    }

    if (String(patient.assignedDoctor?._id) !== String(doctorId)) {
        return res.status(403).json({ 
            success: false,
            message: "You are not assigned to this patient." 
        });
    }

    res.status(200).json({
        success: true,
        data: {
            currentCondition: patient.currentCondition,
            admissionDate: patient.admissionDate
        }
    });
});

// Create or update health report
export const createHealthReport = asyncHandler(async (req, res) => {
    const { doctorId, patientId } = req.params;
    const reportData = req.body;

    // Validate doctor and authorization
    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== "Doctor") {
        return res.status(403).json({ 
            success: false,
            message: "Unauthorized: Only doctors can create health reports." 
        });
    }

    // Validate patient and assignment
    const patient = await User.findById(patientId);
    if (!patient) {
        return res.status(404).json({ 
            success: false,
            message: "Patient not found." 
        });
    }

    if (String(patient.assignedDoctor) !== String(doctorId)) {
        return res.status(403).json({ 
            success: false,
            message: "You are not assigned to this patient." 
        });
    }

    // Create health report
    const report = await HealthReport.create({
        ...reportData,
        doctor: doctorId,
        patient: patientId
    });

    res.status(201).json({
        success: true,
        message: "Health report created successfully",
        data: report
    });
});

// View patient's medical history
export const viewPatientMedicalHistory = asyncHandler(async (req, res) => {
    const { doctorId, patientId } = req.params;

    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== "Doctor") {
        return res.status(403).json({ 
            success: false,
            message: "Unauthorized: Only doctors can access this information." 
        });
    }

    const patient = await User.findById(patientId).populate("assignedDoctor", "userName");
    if (!patient) {
        return res.status(404).json({ 
            success: false,
            message: "Patient not found." 
        });
    }

    if (String(patient.assignedDoctor?._id) !== String(doctorId)) {
        return res.status(403).json({ 
            success: false,
            message: "You are not assigned to this patient." 
        });
    }

    // Get all health reports for this patient
    const healthReports = await HealthReport.find({ patient: patientId })
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        data: {
            medicalHistory: patient.medicalHistory,
            healthReports
        }
    });
});

// Update patient's medicine schedule
export const updatePatientMedicineSchedule = asyncHandler(async (req, res) => {
    const { doctorId, patientId } = req.params;
    const { medicineSchedule } = req.body;

    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== "Doctor") {
        return res.status(403).json({ 
            success: false,
            message: "Unauthorized: Only doctors can perform this action." 
        });
    }

    const patient = await User.findById(patientId).populate("assignedDoctor", "userName");
    if (!patient) {
        return res.status(404).json({ 
            success: false,
            message: "Patient not found." 
        });
    }

    if (String(patient.assignedDoctor?._id) !== String(doctorId)) {
        return res.status(403).json({ 
            success: false,
            message: "You are not assigned to this patient." 
        });
    }

    patient.medicineSchedule = medicineSchedule;
    await patient.save();

    res.status(200).json({
        success: true,
        message: "Medicine schedule updated successfully",
        data: patient.medicineSchedule
    });
});

// Get doctor's tasks
export const getDoctorTasks = asyncHandler(async (req, res) => {
    const { doctorId } = req.params;

    const tasks = await Task.find({ assignedTo: doctorId })
        .sort({ deadline: 1 });

    res.status(200).json({
        success: true,
        data: tasks
    });
});

// Get doctor's shifts
export const getDoctorShifts = asyncHandler(async (req, res) => {
    const { doctorId } = req.params;

    const doctor = await User.findById(doctorId)
        .populate('shifts');

    if (!doctor) {
        return res.status(404).json({ 
            success: false,
            message: "Doctor not found" 
        });
    }

    res.status(200).json({
        success: true,
        data: doctor.shifts
    });
});

// Update doctor's profile
export const updateDoctorProfile = asyncHandler(async (req, res) => {
    const { doctorId } = req.params;
    const updateData = req.body;

    const allowedUpdates = ['firstName', 'lastName', 'email', 'phone', 'doctorDepartment'];
    const updates = Object.keys(updateData);
    
    const isValidOperation = updates.every(update => allowedUpdates.includes(update));
    if (!isValidOperation) {
        return res.status(400).json({ 
            success: false,
            message: "Invalid updates!" 
        });
    }

    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== "Doctor") {
        return res.status(404).json({ 
            success: false,
            message: "Doctor not found" 
        });
    }

    updates.forEach(update => doctor[update] = updateData[update]);
    await doctor.save();

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: doctor
    });
});
