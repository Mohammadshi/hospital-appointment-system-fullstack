import express from "express";

import patientController from "./patient.controller.js";

import { authenticate } from "../../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, patientController.create);

router.get("/:id", authenticate, patientController.getById);

router.patch("/:id", authenticate, patientController.update);

router.delete("/:id", authenticate, patientController.remove);

export default router;
