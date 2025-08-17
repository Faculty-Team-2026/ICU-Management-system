import Joi from 'joi';

export const validateRequest = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        });

        if (error) {
            const errors = error.details.map(detail => ({
                field: detail.path.join('.'),
                message: detail.message
            }));
            
            return res.status(400).json({
                status: 'fail',
                message: 'Validation error',
                errors
            });
        }

        next();
    };
};

// Hospital validation schemas
export const hospitalSchemas = {
    create: Joi.object({
        name: Joi.string().min(2).required(),
        address: Joi.string().required(),
        email: Joi.string().email().required(),
        contactNumber: Joi.string().pattern(/^\+?[\d\s-]{8,}$/).required(),
        licenseNumber: Joi.string().required(),
        capacity: Joi.object({
            totalBeds: Joi.number().integer().min(1).required(),
            availableBeds: Joi.number().integer().min(0).required()
        }).required(),
        location: Joi.object({
            type: Joi.string().valid('Point').required(),
            coordinates: Joi.array().items(Joi.number()).length(2).required()
        }).required()
    }),

    update: Joi.object({
        name: Joi.string().min(2),
        address: Joi.string(),
        email: Joi.string().email(),
        contactNumber: Joi.string().pattern(/^\+?[\d\s-]{8,}$/),
        licenseNumber: Joi.string(),
        capacity: Joi.object({
            totalBeds: Joi.number().integer().min(1),
            availableBeds: Joi.number().integer().min(0)
        }),
        status: Joi.string().valid('Active', 'Inactive', 'Maintenance', 'Blocked')
    }).min(1)
};

// Manager validation schemas
export const managerSchemas = {
    assign: Joi.object({
        managerId: Joi.string().required(),
        hospitalId: Joi.string().required()
    }),

    remove: Joi.object({
        managerId: Joi.string().required(),
        hospitalId: Joi.string().required()
    })
};

// Department validation schemas
export const departmentSchemas = {
    create: Joi.object({
        name: Joi.string().required(),
        hospitalId: Joi.string().required(),
        head: Joi.string(),
        capacity: Joi.object({
            maxPatients: Joi.number().integer().min(1).required(),
            currentPatients: Joi.number().integer().min(0).required()
        })
    })
};
