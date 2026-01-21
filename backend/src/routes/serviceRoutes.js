import express from "express";
import {
  addService,
  getServices,
} from "../controllers/serviceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("superAdmin"), addService);
router.get("/", protect, getServices);

export default router;
