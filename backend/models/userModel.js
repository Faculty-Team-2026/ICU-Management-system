import mongoose from 'mongoose';
import mongooseSequence from 'mongoose-sequence';
import validator from 'validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const AutoIncrement = mongooseSequence(mongoose); // Initialize the plugin

const userSchema = new mongoose.Schema(
    {
        userId: {
            type: Number,
            unique: true,
        },
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            validate: [validator.isEmail, "Invalid email address"],
        },
        password: {
            type: String,
            required: true,
            minlength: [6, "Password must be at least 6 characters"],
            select: false,
        },
        role: {
            type: String,
            required: true,
            enum: [
                "Patient",
                "Doctor",
                "Admin",
                "HospitalManager",
                "Nurse",
                "Receptionist",
            ],
            default: "Patient",
        },
        phone: {
            type: String,
        },
        hospitalId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hospital",
        },
        
        services: [
            {
                serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' },
                reservedAt: { type: Date, default: Date.now },
            },
        ]
        ,
        location: {
            type: {
                type: String, // Must be "Point" for GeoJSON
                enum: ['Point'],
                required: false,
            },
            coordinates: {
                type: [Number], // [longitude, latitude]
                required: false,
            },
        },
        // Specific fields for Patients
        currentCondition: { type: String }, // e.g., allergies, symptoms
        admissionDate: { type: Date },
        medicalHistory: { type: String || "no medical history" },
        assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        medicineSchedule:{ type: String},
        totalFees: {
            type: Number,
            default: 0,
        },

        // Specific fields for Hospital Managers
        managedHospital: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hospital",
            required: function() { return this.role === 'HospitalManager'; }
        },
        permissions: {
            type: [{
                type: String,
                enum: ['manage_staff', 'view_reports', 'edit_hospital', 'manage_departments']
            }],
            default: function() {
                return this.role === 'HospitalManager' ?
                    ['manage_staff', 'view_reports', 'edit_hospital', 'manage_departments'] :
                    [];
            }
        },




        // Specific fields for Doctors
        doctorDepartment: { type: String }, // Department specialization
        patients: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // List of assigned patients

        // Specific fields for Admins
        hospitalId: [{ type: mongoose.Schema.Types.ObjectId, ref: "Hospital" }],

        // Fields for Receptionists
        assignedHospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital" },

        // Fields for Nurses
        shifts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Shift" }],



        // Common timestamps for all roles
    },
    {
        timestamps: true,
    }
);
userSchema.plugin(AutoIncrement, { inc_field: "userId" });
userSchema.index({ location: "2dsphere" });
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    }
    this.password = await bcrypt.hash(this.password, 10);
    next();
});
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};
userSchema.methods.generateJsonWebToken = function () {
    return jwt.sign(
        { id: this._id, role: this.role },
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: process.env.JWT_EXPIRES,
        }
    );
};

const User = mongoose.model("User", userSchema);
export default User;