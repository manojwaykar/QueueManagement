import express from "express";
import {
  upsertInventory,
  getInventory,
} from "../controllers/inventoryController.js";

const router = express.Router();

router.post("/", upsertInventory);
router.get("/:counterId", getInventory);

export default router;
