import Joi from "joi";


export const idSchema = Joi.object({

  id: Joi.string()
    .required(),

});


export const updateUserRoleSchema = Joi.object({

  role: Joi.string()
    .valid(
      "PATIENT",
      "DOCTOR",
      "ADMIN"
    )
    .required(),

});