import { ErrorHandler } from "../utils/errorHandler.js";
import * as adminService from "../services/adminService.js";

// User Management
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await adminService.getAllUsers();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await adminService.getUserById(req.params.id);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const user = await adminService.createUser(req.body);
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const updatedUser = await adminService.updateUser(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    await adminService.deleteUser(req.params.id);
    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!role) {
      throw new ErrorHandler("Role is required", 400);
    }
    
    const user = await adminService.updateUserRole(req.params.id, role);
    res.status(200).json({
      success: true,
      message: "User role updated successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// Hospital Management
export const getAllHospitals = async (req, res, next) => {
  try {
    const hospitals = await adminService.getAllHospitals();
    res.status(200).json({
      success: true,
      data: hospitals
    });
  } catch (error) {
    next(error);
  }
};

export const deleteHospital = async (req, res, next) => {
  try {
    await adminService.deleteHospital(req.params.id);
    res.status(200).json({
      success: true,
      message: "Hospital deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

// System Statistics
export const getSystemStats = async (req, res, next) => {
  try {
    const stats = await adminService.getSystemStats();
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

//
