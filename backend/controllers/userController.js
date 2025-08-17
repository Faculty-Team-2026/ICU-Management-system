import User from '../models/userModel.js';
import ErrorHandler from '../utils/errorHandler.js';

// Profile management for logged-in user
export const getMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return next(new ErrorHandler('User not found', 404));
        }
        
        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        next(error);
    }
};

export const updateMe = async (req, res, next) => {
    try {
        const { name, email, password, phone } = req.body;
        
        // Fields that can be updated
        const updates = {};
        if (name) updates.name = name;
        if (email) updates.email = email;
        if (password) updates.password = password;
        if (phone) updates.phone = phone;
        
        // Update user
        const user = await User.findByIdAndUpdate(
            req.user.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );
        
        if (!user) {
            return next(new ErrorHandler('User not found', 404));
        }
        
        // Remove password from output
        user.password = undefined;
        
        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user
        });
    } catch (error) {
        next(error);
    }
};

export const deleteMe = async (req, res, next) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { active: false },
            { new: true }
        );
        
        if (!user) {
            return next(new ErrorHandler('User not found', 404));
        }
        
        res.status(200).json({
            success: true,
            message: 'Account deactivated successfully'
        });
    } catch (error) {
        next(error);
    }
};

// User management (generic endpoints)
export const getUser = async (req, res, next) => {
    try {
        // Check if user is requesting their own data or is admin
        if (req.user.id !== req.params.id && req.user.role !== 'Admin') {
            return next(new ErrorHandler('Not authorized to access this resource', 403));
        }
        
        const user = await User.findById(req.params.id);
        if (!user) {
            return next(new ErrorHandler('User not found', 404));
        }
        
        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        next(error);
    }
};

export const updateUser = async (req, res, next) => {
    try {
        // Check if user is updating their own data or is admin
        if (req.user.id !== req.params.id && req.user.role !== 'Admin') {
            return next(new ErrorHandler('Not authorized to update this resource', 403));
        }
        
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );
        
        if (!user) {
            return next(new ErrorHandler('User not found', 404));
        }
        
        // Remove password from output
        user.password = undefined;
        
        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            user
        });
    } catch (error) {
        next(error);
    }
};

export const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        
        if (!user) {
            return next(new ErrorHandler('User not found', 404));
        }
        
        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};