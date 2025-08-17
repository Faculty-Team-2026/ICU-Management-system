import mongoose from 'mongoose';
import mongooseSequence from 'mongoose-sequence';

const AutoIncrement = mongooseSequence(mongoose);

const healthReportSchema = new mongoose.Schema({
    reportID: {
        type: Number,
        unique: true,
    },
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to Patient
        required: true,
    },
    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to Doctor
        required: true,
    },
    diagnosis: {
        type: String,
        required: true,
    },
    symptoms: [{
        type: String,
        required: true,
    }],
    vitals: {
        temperature: Number,
        bloodPressure: String,
        heartRate: Number,
        respiratoryRate: Number,
        oxygenSaturation: Number
    },
    medications: [{
        name: String,
        dosage: String,
        frequency: String,
        duration: String
    }],
    notes: String,
    nextCheckup: Date,
    status: {
        type: String,
        enum: ['Stable', 'Critical', 'Improving', 'Deteriorating'],
        required: true
    }
}, {
    timestamps: true
});

healthReportSchema.plugin(AutoIncrement, { inc_field: 'reportID' });

const HealthReport = mongoose.model('HealthReport', healthReportSchema);

export default HealthReport;