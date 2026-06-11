import Joi from "joi";

export const createDoctorSchema = Joi.object({
  userId: Joi.number().required(),
  specialty: Joi.string().optional(),
  licenseNumber: Joi.string().required(),
  experience: Joi.number().optional(),
  bio: Joi.string().optional(),
});

export const getDoctorByIdSchema = Joi.object({
  id: Joi.number().required(),
});

export const updateDoctorSchema = Joi.object({
  specialty: Joi.string().optional(),
  licenseNumber: Joi.string().optional(),
  experience: Joi.number().optional(),
  bio: Joi.string().optional(),
});
