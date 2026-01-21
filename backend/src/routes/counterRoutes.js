import express from "express";
import { nextCustomer } from "../controllers/counterController.js";

const router = express.Router();

router.post("/:id/next", nextCustomer);

export default router;
