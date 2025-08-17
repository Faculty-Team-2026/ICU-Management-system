import express from "express";
const router = express.Router();
import { verifyToken, isAdmin } from "../utils/authMiddleware.js";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  updateUserRole,
  getAllHospitals,
  deleteHospital,
  getSystemStats
} from "../controllers/adminController.js";

// Apply auth middleware to all admin routes
router.use(verifyToken, isAdmin);

// User Management Routes
router.get("/users", getAllUsers);
router.post("/users", createUser);
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.put("/users/:id/role", updateUserRole);

// Hospital Management Routes
router.get("/hospitals", getAllHospitals);
router.delete("/hospitals/:id", deleteHospital);

// System Statistics Route
router.get("/stats", getSystemStats);

export default router;
