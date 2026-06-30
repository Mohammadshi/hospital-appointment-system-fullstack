import express from "express";

import appointmentController from "./appointment.controller.js";

import { authenticate } from "../../middleware/auth.middleware.js";

import { validate } from "./appointment.validation.js";

import {
  createAppointmentSchema,
  updateAppointmentSchema,
} from "./appointment.schema.js";

const router = express.Router();

router.post(
  "/",
  authenticate,
  validate(createAppointmentSchema),
  appointmentController.create
);

router.get(
  "/my",
  authenticate,
  appointmentController.myAppointments
);

router.get(
  "/doctor/:id",
  authenticate,
  appointmentController.doctorAppointments
);

router.patch(
  "/:id",
  authenticate,
  validate(updateAppointmentSchema),
  appointmentController.update
);

export default router;
