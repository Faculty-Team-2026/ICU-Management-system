import User from '../models/userModel.js';
import ErrorHandler from '../utils/errorHandler.js';

export class UserService {
    static async getUserById(userId) {
        const user = await User.findById(userId);
        if (!user) {
            throw new ErrorHandler('User not found', 404);
        }
        return user;
    }
    
    static async updateUser(userId, updates) {
        const user = await User.findByIdAndUpdate(userId, updates, {
            new: true,
            runValidators: true,
        });
        if (!user) {
            throw new ErrorHandler('User not found', 404);
        }
        return user;
    }
    
    static async deleteUser(userId) {
        const user = await User.findByIdAndDelete(userId);
        if (!user) {
            throw new ErrorHandler('User not found', 404);
        }
        return user;
    }
    
    static async deactivateUser(userId) {
        const user = await User.findByIdAndUpdate(
            userId,
            { active: false },
            { new: true }
        );
        if (!user) {
            throw new ErrorHandler('User not found', 404);
        }
        return user;
    }
}