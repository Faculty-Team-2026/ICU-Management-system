import express from 'express';
import { protect, restrictTo } from '../utils/authMiddleware.js';
import {
    validateCreateHospital,
    validateUpdateHospital,
    validateManageStaff,
    validateUpdateCapacity,
    validateQueryParams
} from '../middleware/hospitalValidation.js';

import {
    createHospital,
    getHospitals,
    getHospital,
    updateHospital,
    deleteHospital,
    manageHospitalStaff,
    updateHospitalCapacity,
    getHospitalStats,
    getNearbyHospitals
} from '../controllers/hospitalController.js';

const router = express.Router();

// Protect all routes after this middleware
router.use(protect);

// Public routes (still need authentication)
router.get('/nearby', getNearbyHospitals);
router.get('/', validateQueryParams, getHospitals);
router.get('/:id', getHospital);

// Restricted routes
router.use(restrictTo('admin', 'superadmin'));

router.post('/', validateCreateHospital, createHospital);
router.put('/:id', validateUpdateHospital, updateHospital);
router.delete('/:id', deleteHospital);

// Hospital management routes
router.put('/:id/staff', validateManageStaff, manageHospitalStaff);
router.put('/:id/capacity', validateUpdateCapacity, updateHospitalCapacity);
router.get('/:id/stats', getHospitalStats);

export default router;
