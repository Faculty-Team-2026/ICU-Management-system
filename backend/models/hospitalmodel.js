import mongoose from 'mongoose';
import validator from 'validator';

const hospitalSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Hospital name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters long']
        },
        address: {
            type: String,
            required: [true, 'Address is required'],
            trim: true
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            validate: [validator.isEmail, 'Invalid email address']
        },
        location: {
            type: {
                type: String,
                enum: ['Point'],
                required: true
            },
            coordinates: {
                type: [Number],
                required: true
            }
        },
        contactNumber: {
            type: String,
            required: [true, 'Contact number is required'],
            validate: {
                validator: function(v) {
                    return /^\+?[\d\s-]{8,}$/.test(v);
                },
                message: 'Please enter a valid contact number'
            }
        },
        licenseNumber: {
            type: String,
            required: [true, 'License number is required'],
            unique: true
        },
        capacity: {
            totalBeds: {
                type: Number,
                required: [true, 'Total beds capacity is required'],
                min: [1, 'Capacity must be at least 1']
            },
            availableBeds: {
                type: Number,
                required: true,
                validate: {
                    validator: function(v) {
                        return v <= this.capacity.totalBeds;
                    },
                    message: 'Available beds cannot exceed total beds'
                }
            }
        },
        status: {
            type: String,
            enum: ['Active', 'Inactive', 'Maintenance', 'Blocked'],
            default: 'Active'
        },
        managers: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }],
        departments: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Department'
        }],
        metadata: {
            establishedDate: Date,
            lastInspectionDate: Date,
            certifications: [String],
            rating: {
                type: Number,
                min: 0,
                max: 5,
                default: 0
            }
        }
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);
// Indexes for better query performance
hospitalSchema.index({ location: '2dsphere' });
hospitalSchema.index({ name: 1, address: 1 }, { unique: true });
hospitalSchema.index({ 'capacity.availableBeds': 1 });
hospitalSchema.index({ status: 1 });

// Virtual for occupancy rate
hospitalSchema.virtual('occupancyRate').get(function() {
    if (!this.capacity.totalBeds) return 0;
    return ((this.capacity.totalBeds - this.capacity.availableBeds) / this.capacity.totalBeds * 100).toFixed(2);
});

// Method to check if hospital can accept more patients
hospitalSchema.methods.canAcceptPatients = function() {
    return this.status === 'Active' && this.capacity.availableBeds > 0;
};

// Method to add a manager
hospitalSchema.methods.addManager = function(managerId) {
    if (!this.managers.includes(managerId)) {
        this.managers.push(managerId);
    }
    return this.save();
};

// Method to remove a manager
hospitalSchema.methods.removeManager = function(managerId) {
    this.managers = this.managers.filter(id => !id.equals(managerId));
    return this.save();
};

// Pre-save middleware to validate capacity
hospitalSchema.pre('save', function(next) {
    if (this.isModified('capacity.availableBeds')) {
        if (this.capacity.availableBeds > this.capacity.totalBeds) {
            next(new Error('Available beds cannot exceed total beds capacity'));
        }
    }
    next();
});

// Statics for common queries
hospitalSchema.statics.findActive = function() {
    return this.find({ status: 'Active' });
};

hospitalSchema.statics.findByManager = function(managerId) {
    return this.find({ managers: managerId });
};

hospitalSchema.statics.findWithAvailableBeds = function() {
    return this.find({
        status: 'Active',
        'capacity.availableBeds': { $gt: 0 }
    });
};

const Hospital = mongoose.model('Hospital', hospitalSchema);
export default Hospital;
