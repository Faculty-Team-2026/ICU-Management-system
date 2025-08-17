import User from '../models/userModel.js';
import ErrorHandler from '../utils/errorHandler.js';

export class AuthService {
    static async registerUser(userData) {
        const { name, email, password, role = 'Patient' } = userData;
        
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new ErrorHandler('Email already registered', 400);
        }
        
        // Create user
        const user = await User.create({
            name,
            email,
            password,
            role
        });
        
        return user;
    }
    
    static async authenticateUser(email, password) {
        // Check if email and password are provided
        if (!email || !password) {
            throw new ErrorHandler('Please provide email and password', 400);
        }
        
        // Find user by email and select password
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            throw new ErrorHandler('Invalid email or password', 401);
        }
        
        // Check if password is correct
        const isPasswordMatched = await user.comparePassword(password);
        if (!isPasswordMatched) {
            throw new ErrorHandler('Invalid email or password', 401);
        }
        
        return user;
    }
}