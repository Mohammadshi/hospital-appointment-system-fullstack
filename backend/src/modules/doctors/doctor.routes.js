import express from "express";

import { doctorController } from "./doctor.controller.js";
import { validate } from "./doctor.validation.js";

import {
  createDoctorSchema,
  getDoctorByIdSchema,
  updateDoctorSchema,
} from "./doctor.schemas.js";

const router = express.Router();

router.post("/", validate(createDoctorSchema), doctorController.create);

router.get("/", doctorController.getAll);

router.get(
  "/:id",
  validate(getDoctorByIdSchema, "params"),
  doctorController.getById
);

router.put("/:id", validate(updateDoctorSchema), doctorController.update);

router.delete(
  "/:id",
  validate(getDoctorByIdSchema, "params"),
  doctorController.delete
);

export default router;
