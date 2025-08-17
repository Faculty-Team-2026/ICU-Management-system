import User from '../models/userModel.js';
import HealthReport from '../models/healthReportModel.js';
import Task from '../models/taskModel.js';
import MedicalHistory from '../models/medicalHistoryModel.js';

class DoctorService {
    // Get all patients assigned to a doctor
    async getAssignedPatients(doctorId) {
        const doctor = await User.findById(doctorId)
            .populate('patients')
            .select('patients');
        
        if (!doctor) {
            throw new Error('Doctor not found');
        }
        
        return doctor.patients;
    }

    // Create a new health report for a patient
    async createHealthReport(doctorId, patientId, reportData) {
        const doctor = await User.findById(doctorId);
        const patient = await User.findById(patientId);

        if (!doctor || doctor.role !== 'Doctor') {
            throw new Error('Doctor not found or invalid role');
        }

        if (!patient) {
            throw new Error('Patient not found');
        }

        // Verify that the patient is assigned to this doctor
        if (!doctor.patients.includes(patientId)) {
            throw new Error('Patient is not assigned to this doctor');
        }

        const report = await HealthReport.create({
            ...reportData,
            doctor: doctorId,
            patient: patientId
        });

        return report;
    }

    // Get patient's medical history
    async getPatientMedicalHistory(doctorId, patientId) {
        const doctor = await User.findById(doctorId);
        const patient = await User.findById(patientId);

        if (!doctor || doctor.role !== 'Doctor') {
            throw new Error('Doctor not found or invalid role');
        }

        if (!patient) {
            throw new Error('Patient not found');
        }

        // Verify that the patient is assigned to this doctor
        if (!doctor.patients.includes(patientId)) {
            throw new Error('Patient is not assigned to this doctor');
        }

        const medicalHistory = await MedicalHistory.find({ patient: patientId })
            .sort({ createdAt: -1 });

        return medicalHistory;
    }

    // Get doctor's shifts
    async getDoctorShifts(doctorId) {
        const doctor = await User.findById(doctorId)
            .populate('shifts')
            .select('shifts');

        if (!doctor) {
            throw new Error('Doctor not found');
        }

        return doctor.shifts;
    }

    // Get doctor's tasks
    async getDoctorTasks(doctorId) {
        const tasks = await Task.find({ assignedTo: doctorId })
            .sort({ deadline: 1 });

        return tasks;
    }

    // Update doctor's profile
    async updateDoctorProfile(doctorId, updateData) {
        const allowedUpdates = ['firstName', 'lastName', 'email', 'phone', 'doctorDepartment'];
        const updates = Object.keys(updateData);
        
        // Validate update fields
        const isValidOperation = updates.every(update => allowedUpdates.includes(update));
        if (!isValidOperation) {
            throw new Error('Invalid updates!');
        }

        const doctor = await User.findById(doctorId);
        if (!doctor || doctor.role !== 'Doctor') {
            throw new Error('Doctor not found or invalid role');
        }

        updates.forEach(update => doctor[update] = updateData[update]);
        await doctor.save();

        return doctor;
    }

    // Get doctor's hospital info
    async getDoctorHospital(doctorId) {
        const doctor = await User.findById(doctorId)
            .populate('hospitalId')
            .select('hospitalId');

        if (!doctor) {
            throw new Error('Doctor not found');
        }

        return doctor.hospitalId;
    }

    // Get doctor's department info
    async getDoctorDepartment(doctorId) {
        const doctor = await User.findById(doctorId)
            .select('doctorDepartment');

        if (!doctor) {
            throw new Error('Doctor not found');
        }

        return doctor.doctorDepartment;
    }
}

export default new DoctorService();
