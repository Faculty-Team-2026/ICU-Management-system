import { AuthService } from '../services/authService.js';
import ErrorHandler from '../utils/errorHandler.js';

export const register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;
        
        // Validate required fields
        if (!name || !email || !password) {
            return next(new ErrorHandler('Please provide name, email and password', 400));
        }
        
        const user = await AuthService.registerUser({ name, email, password, role });
        
        // Generate token
        const token = user.generateJsonWebToken();
        
        // Remove password from output
        user.password = undefined;
        
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        
        // Validate required fields
        if (!email || !password) {
            return next(new ErrorHandler('Please provide email and password', 400));
        }
        
        const user = await AuthService.authenticateUser(email, password);
        
        // Generate token
        const token = user.generateJsonWebToken();
        
        // Remove password from output
        user.password = undefined;
        
        res.status(200).json({
            success: true,
            message: 'User logged in successfully',
            token,
            user
        });
    } catch (error) {
        next(error);
    }
};