import Joi from 'joi';
import { validateRequest } from '../utils/validation.js';

// Base schema for hospital location
const locationSchema = Joi.object({
    type: Joi.string().valid('Point').required(),
    coordinates: Joi.array().items(Joi.number()).length(2).required()
}).required();

// Base schema for hospital capacity
const capacitySchema = Joi.object({
    totalBeds: Joi.number().integer().min(1).required(),
    availableBeds: Joi.number().integer().min(0).required()
}).required();

// Schema for creating a hospital
const createHospitalSchema = Joi.object({
    name: Joi.string().min(2).required(),
    address: Joi.string().required(),
    email: Joi.string().email().required(),
    contactNumber: Joi.string().pattern(/^\+?[\d\s-]{8,}$/).required(),
    location: locationSchema,
    capacity: capacitySchema,
    licenseNumber: Joi.string().required(),
    metadata: Joi.object({
        establishedDate: Joi.date(),
        lastInspectionDate: Joi.date(),
        certifications: Joi.array().items(Joi.string())
    })
});

// Schema for updating a hospital
const updateHospitalSchema = Joi.object({
    name: Joi.string().min(2),
    address: Joi.string(),
    email: Joi.string().email(),
    contactNumber: Joi.string().pattern(/^\+?[\d\s-]{8,}$/),
    capacity: Joi.object({
        totalBeds: Joi.number().integer().min(1),
        availableBeds: Joi.number().integer().min(0)
    }),
    status: Joi.string().valid('Active', 'Inactive', 'Maintenance', 'Blocked'),
    metadata: Joi.object({
        establishedDate: Joi.date(),
        lastInspectionDate: Joi.date(),
        certifications: Joi.array().items(Joi.string())
    })
}).min(1);

// Schema for managing hospital staff
const manageStaffSchema = Joi.object({
    userId: Joi.string().required(),
    action: Joi.string().valid('addManager', 'removeManager').required()
});

// Schema for assigning manager to hospital
const assignManagerSchema = Joi.object({
    userId: Joi.string().required()
});

// Schema for updating hospital capacity
const updateCapacitySchema = Joi.object({
    totalBeds: Joi.number().integer().min(1).required(),
    availableBeds: Joi.number().integer().min(0).required()
});

// Schema for query parameters
const querySchema = Joi.object({
    page: Joi.number().integer().min(1),
    limit: Joi.number().integer().min(1).max(100),
    status: Joi.string().valid('Active', 'Inactive', 'Maintenance', 'Blocked'),
    sortBy: Joi.string(),
    sortOrder: Joi.string().valid('asc', 'desc'),
    search: Joi.string(),
    hasAvailableBeds: Joi.boolean()
});

// Export middleware functions
export const validateCreateHospital = validateRequest(createHospitalSchema);
export const validateUpdateHospital = validateRequest(updateHospitalSchema);
export const validateManageStaff = validateRequest(manageStaffSchema);
export const validateUpdateCapacity = validateRequest(updateCapacitySchema);
export const validateQueryParams = validateRequest(querySchema);
export const validateAssignManager = validateRequest(assignManagerSchema);
