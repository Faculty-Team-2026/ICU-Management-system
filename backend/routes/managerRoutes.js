import express from "express";
import {
  assignBackupManager,
  registerICU,
  deleteICU,
  updateICU,
  viewICUs,
  addEmployee,
  removeEmployee,
  trackEmployeeTasks,
  createAndAssignTask,
  registerVisitorRoom,

  calculateFees,
  viewAllEmployees,
  viewICUById,
  // Hospital Manager functions
  assignManagerToHospital,
  removeManagerFromHospital,
  getHospitalManagers,
  updateHospitalAsManager
} from "../controllers/managerController.js";

const router = express.Router();

router.post("/assign-backup-manager", assignBackupManager);
router.post("/register-icu", registerICU);
router.delete("/delete-icu/:icuId", deleteICU);
router.put("/update-icu/:icuId", updateICU);
router.get("/view-icus", viewICUs);
router.post("/add-employee", addEmployee);
router.delete("/remove-employee/:userId", removeEmployee);
router.get("/track-employee-tasks", trackEmployeeTasks);
router.post("/create-and-assign-task", createAndAssignTask);
router.post("/register-visitor-room", registerVisitorRoom);
router.get("/calculate-fees/:userId", calculateFees);
router.get("/view-icu-byid/:icuId", viewICUById);

router.get("/view-all-employees/:managerId", viewAllEmployees);

// Hospital Management Routes
router.post("/hospitals/:hospitalId/managers", assignManagerToHospital);
router.delete("/hospitals/:hospitalId/managers/:managerId", removeManagerFromHospital);
router.get("/hospitals/:hospitalId/managers", getHospitalManagers);
router.put("/hospitals/:hospitalId", updateHospitalAsManager);

export default router;
