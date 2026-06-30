import Joi from "joi";

export const createAppointmentSchema = Joi.object({
  doctorId: Joi.string().required(),

  date: Joi.date().required(),
});

export const updateAppointmentSchema = Joi.object({
  status: Joi.string()
    .valid("PENDING", "CONFIRMED", "CANCELLED", "COMPLETED")
    .required(),
});

export const idSchema = Joi.object({
  id: Joi.string().required(),
});
