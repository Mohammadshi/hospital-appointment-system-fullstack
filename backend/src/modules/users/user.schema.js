import Joi from "joi";

export const updateProfileSchema = Joi.object({
  firstName: Joi.string().min(2).max(50),

  lastName: Joi.string().min(2).max(50),

  phone: Joi.string().max(20),
});