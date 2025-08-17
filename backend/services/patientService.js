import User from '../models/userModel.js';
import HealthReport from '../models/healthReportModel.js';
import MedicalHistory from '../models/medicalHistoryModel.js';
import Appointment from '../models/appointmentModel.js';
import Feedback from '../models/feedbackModel.js';
import Hospital from '../models/hospitalmodel.js';

class PatientService {
    // Profile Management
    async getPatientProfile(patientId) {
        const patient = await User.findById(patientId)
            .select('-userPass')
            .populate('assignedDoctor', 'userName firstName lastName');
            
        if (!patient || patient.role !== 'Patient') {
            throw new Error('Patient not found');
        }

        return patient;
    }

    async updatePatientProfile(patientId, updateData) {
        const allowedUpdates = [
            'firstName', 
            'lastName', 
            'email', 
            'phone', 
            'emergencyContact',
            'currentCondition'
        ];
        
        const updates = Object.keys(updateData);
        const isValidOperation = updates.every(update => allowedUpdates.includes(update));
        
        if (!isValidOperation) {
            throw new Error('Invalid updates!');
        }

        const patient = await User.findById(patientId);
        if (!patient || patient.role !== 'Patient') {
            throw new Error('Patient not found');
        }

        updates.forEach(update => patient[update] = updateData[update]);
        await patient.save();

        return patient;
    }

    // Medical History & Reports
    async getMedicalHistory(patientId) {
        const patient = await User.findById(patientId);
        if (!patient || patient.role !== 'Patient') {
            throw new Error('Patient not found');
        }

        const medicalHistory = await MedicalHistory.find({ patient: patientId })
            .sort({ createdAt: -1 });

        return medicalHistory;
    }

    async getHealthReports(patientId) {
        const patient = await User.findById(patientId);
        if (!patient || patient.role !== 'Patient') {
            throw new Error('Patient not found');
        }

        const reports = await HealthReport.find({ patient: patientId })
            .populate('doctor', 'userName firstName lastName')
            .sort({ createdAt: -1 });

        return reports;
    }

    // Appointments
    async createAppointment(patientId, appointmentData) {
        const patient = await User.findById(patientId);
        if (!patient || patient.role !== 'Patient') {
            throw new Error('Patient not found');
        }

        const doctor = await User.findById(appointmentData.doctor);
        if (!doctor || doctor.role !== 'Doctor') {
            throw new Error('Doctor not found');
        }

        const appointment = await Appointment.create({
            ...appointmentData,
            patient: patientId
        });

        return appointment;
    }

    async getAppointments(patientId) {
        const patient = await User.findById(patientId);
        if (!patient || patient.role !== 'Patient') {
            throw new Error('Patient not found');
        }

        const appointments = await Appointment.find({ patient: patientId })
            .populate('doctor', 'userName firstName lastName')
            .sort({ dateTime: 1 });

        return appointments;
    }

    async cancelAppointment(patientId, appointmentId, cancellationReason) {
        const appointment = await Appointment.findOne({
            _id: appointmentId,
            patient: patientId
        });

        if (!appointment) {
            throw new Error('Appointment not found');
        }

        if (appointment.status === 'Cancelled') {
            throw new Error('Appointment is already cancelled');
        }

        if (appointment.status === 'Completed') {
            throw new Error('Cannot cancel a completed appointment');
        }

        appointment.status = 'Cancelled';
        appointment.cancelledBy = patientId;
        appointment.cancellationReason = cancellationReason;
        await appointment.save();

        return appointment;
    }

    // Feedback
    async submitFeedback(patientId, feedbackData) {
        const patient = await User.findById(patientId);
        if (!patient || patient.role !== 'Patient') {
            throw new Error('Patient not found');
        }

        const feedback = await Feedback.create({
            ...feedbackData,
            patient: patientId
        });

        return feedback;
    }

    async getFeedbackHistory(patientId) {
        const patient = await User.findById(patientId);
        if (!patient || patient.role !== 'Patient') {
            throw new Error('Patient not found');
        }

        const feedback = await Feedback.find({ patient: patientId })
            .sort({ createdAt: -1 });

        return feedback;
    }

    // Hospital Info
    async getHospitalInfo(patientId) {
        const patient = await User.findById(patientId);
        if (!patient || patient.role !== 'Patient') {
            throw new Error('Patient not found');
        }

        const hospital = await Hospital.findById(patient.hospitalId)
            .populate('departments')
            .populate('services');

        if (!hospital) {
            throw new Error('Hospital not found');
        }

        return hospital;
    }
}

export default new PatientService();
