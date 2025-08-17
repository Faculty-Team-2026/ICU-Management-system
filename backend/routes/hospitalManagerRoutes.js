import express from 'express';
import { protect, restrictTo } from '../utils/authMiddleware.js';
import {
    assignManagerToHospital,
    removeManagerFromHospital,
    getHospitalManagers,
    updateHospitalAsManager
} from '../controllers/hospitalManagerController.js';
import { validateAssignManager } from '../middleware/hospitalValidation.js';

const router = express.Router();

// Protect all routes
router.use(protect);

// Hospital Manager routes
router.get('/:hospitalId/managers', restrictTo('Admin', 'HospitalManager'), getHospitalManagers);

// Admin only routes
router.post('/:hospitalId/managers', restrictTo('Admin'), validateAssignManager, assignManagerToHospital);
router.delete('/:hospitalId/managers/:managerId', restrictTo('Admin'), removeManagerFromHospital);

// Hospital Manager specific routes
router.put('/:hospitalId', restrictTo('HospitalManager'), updateHospitalAsManager);

export default router;
