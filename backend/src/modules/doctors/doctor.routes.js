import express from "express";

import { doctorController } from "./doctor.controller.js";
import { validate } from "./doctor.validation.js";

import {
  createDoctorSchema,
  getDoctorByIdSchema,
  updateDoctorSchema,
} from "./doctor.schema.js";
import { authenticate } from "../../middleware/auth.middleware.js";
import { isAdmin } from "../../middleware/admin.middleware.js";

const router = express.Router();

router.post(
  "/",
  authenticate,
  isAdmin,
  validate(createDoctorSchema),
  doctorController.create
);
router.get("/", authenticate, isAdmin, doctorController.getAll);
router.get(
  "/:id",
  authenticate,
  isAdmin,
  validate(getDoctorByIdSchema, "params"),
  doctorController.getById
);
router.put(
  "/:id",
  authenticate,
  isAdmin,
  validate(updateDoctorSchema),
  doctorController.update
);
router.delete(
  "/:id",
  authenticate,
  isAdmin,
  validate(getDoctorByIdSchema, "params"),
  doctorController.delete
);

export default router;
