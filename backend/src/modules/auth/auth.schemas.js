import Joi from "joi";

export const registerSchema = Joi.object({
  firstName: Joi.string()
    .min(2)
    .max(50)
    .required(),

  lastName: Joi.string()
    .min(2)
    .max(50)
    .required(),

  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .min(6)
    .required(),

  phone: Joi.string()
    .pattern(/^[0-9]{11}$/)
    .optional(),

  nationalId: Joi.string()
    .length(10)
    .optional(),

  role: Joi.string()
    .valid(
      "PATIENT",
      "DOCTOR",
      "ADMIN"
    )
    .default("PATIENT"),
});

export const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .required(),
});


export const updateSchema = Joi.object({
  firstName: Joi.string()
    .min(2)
    .max(50)
    .required(),

  lastName: Joi.string()
    .min(2)
    .max(50)
    .required(),

  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .min(6)
    .required(),

  phone: Joi.string()
    .pattern(/^[0-9]{11}$/)
    .optional(),

  nationalId: Joi.string()
    .length(10)
    .optional(),

  role: Joi.string()
    .valid(
      "PATIENT",
      "DOCTOR",
      "ADMIN"
    )
    .default("PATIENT"),
});
