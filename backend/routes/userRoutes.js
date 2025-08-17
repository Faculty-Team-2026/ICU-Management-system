import express from 'express';
import { 
    getMe, 
    updateMe, 
    deleteMe,
    getUser,
    updateUser,
    deleteUser
} from '../controllers/userController.js';
import { authMiddleware, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Profile routes (for logged-in user)
router.get('/me', authMiddleware, getMe);
router.put('/me', authMiddleware, updateMe);
router.delete('/me', authMiddleware, deleteMe);

// User management routes (generic endpoints)
router.get('/:id', authMiddleware, getUser);
router.put('/:id', authMiddleware, updateUser);
router.delete('/:id', authMiddleware, requireAdmin, deleteUser);

export default router;