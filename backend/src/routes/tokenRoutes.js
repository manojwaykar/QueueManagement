import express from "express";
import {
  requestToken,
  getMyTokens,
  getServiceTokens,
  acceptToken,
  completeToken,
  getAllTokens,
} from "../controllers/tokenController.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// USER
router.post("/", protect, requestToken);
router.get("/my", protect, getMyTokens);

// SERVICE ADMIN
router.get(
  "/service/:serviceId",
  protect,
  allowRoles("serviceAdmin", "superAdmin"),
  getServiceTokens
);

router.put(
  "/:id/accept",
  protect,
  allowRoles("serviceAdmin", "superAdmin"),
  acceptToken
);

router.put(
  "/:id/complete",
  protect,
  allowRoles("serviceAdmin", "superAdmin"),
  completeToken
);

router.get(
  "/all",
  protect,
  allowRoles("superAdmin"),
  getAllTokens
);


export default router;
