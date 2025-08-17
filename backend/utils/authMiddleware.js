import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import ErrorHandler from '../utils/errorHandler.js';

// Verify JWT token middleware
export const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1] || req.cookies?.token;

        if (!token) {
            return next(new ErrorHandler("Not authenticated. Please log in.", 401));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
        
        if (!req.user) {
            return next(new ErrorHandler("User not found.", 404));
        }

        next();
    } catch (error) {
        next(new ErrorHandler("Authentication failed", 401));
    }
};

// Admin role check middleware
export const isAdmin = (req, res, next) => {
    if (req.user.role !== "Admin") {
        return next(new ErrorHandler("Access denied. Admin privileges required.", 403));
    }
    next();
};

// Role authorization middleware
export const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return next(new ErrorHandler(`Role: ${req.user.role} is not authorized to access this resource`, 403));
        }
        next();
    };
};
