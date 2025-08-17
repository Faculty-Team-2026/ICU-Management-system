import User from "../models/userModel.js";
import Hospital from "../models/hospitalmodel.js";
import { ErrorHandler } from "../utils/errorHandler.js";
import bcrypt from "bcrypt";

export const getAllUsers = async () => {
  return await User.find().select("-userPass");
};

export const getUserById = async (id) => {
  const user = await User.findById(id).select("-userPass");
  if (!user) {
    throw new ErrorHandler("User not found", 404);
  }
  return user;
};

export const createUser = async (userData) => {
  const { firstName, lastName, userName, email, password, role, hospitalId } = userData;

  if (!firstName || !lastName || !email || !password || !role) {
    throw new ErrorHandler("Required fields missing", 400);
  }

  const existingUser = await User.findOne({ $or: [{ email }, { userName }] });
  if (existingUser) {
    throw new ErrorHandler("User with this email or username already exists", 400);
  }

  if (hospitalId) {
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      throw new ErrorHandler("Hospital not found", 404);
    }
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    firstName,
    lastName,
    userName,
    email,
    userPass: hashedPassword,
    role,
    hospitalId
  });

  await newUser.save();
  return newUser;
};

export const updateUser = async (id, updateData) => {
  const user = await User.findById(id);
  if (!user) {
    throw new ErrorHandler("User not found", 404);
  }

  if (updateData.password) {
    updateData.userPass = await bcrypt.hash(updateData.password, 10);
    delete updateData.password;
  }

  if (updateData.hospitalId) {
    const hospital = await Hospital.findById(updateData.hospitalId);
    if (!hospital) {
      throw new ErrorHandler("Hospital not found", 404);
    }
  }

  const updatedUser = await User.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true }
  ).select("-userPass");

  return updatedUser;
};

export const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    throw new ErrorHandler("User not found", 404);
  }
  return user;
};

export const updateUserRole = async (id, newRole) => {
  const user = await User.findById(id);
  if (!user) {
    throw new ErrorHandler("User not found", 404);
  }

  user.role = newRole;
  await user.save();
  
  return user;
};

export const getAllHospitals = async () => {
  return await Hospital.find();
};

export const deleteHospital = async (id) => {
  const hospital = await Hospital.findByIdAndDelete(id);
  if (!hospital) {
    throw new ErrorHandler("Hospital not found", 404);
  }
  return hospital;
};

export const getSystemStats = async () => {
  const stats = {
    totalUsers: await User.countDocuments(),
    totalHospitals: await Hospital.countDocuments(),
    usersByRole: await User.aggregate([
      {
        $group: {
          _id: "$role",
          count: { $sum: 1 }
        }
      }
    ]),
    hospitalStats: await Hospital.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ])
  };
  
  return stats;
};
