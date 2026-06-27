import Joi from "joi";


export const createPatientSchema = Joi.object({

  birthDate: Joi.date().optional(),

  gender: Joi.string().valid(
    "man",
    "female",
    "other"
  )

});


export const getPatientByIdSchema = Joi.object({

  id: Joi.string().required(),

});


export const updatePatientSchema = Joi.object({

  birthDate: Joi.date().optional(),

  gender: Joi.string().valid(
    "male",
    "female",
    "unknown"
  ).default("unknown"),

});