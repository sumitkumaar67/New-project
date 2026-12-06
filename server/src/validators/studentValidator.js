import Joi from "joi";

export const studentProfileSchema = Joi.object({
  bio: Joi.string().trim().allow("").default(""),

  college: Joi.string().trim().allow("").default(""),

  whatsapp: Joi.string()
    .trim()
    .pattern(/^\d{10}$/)
    .required()
    .messages({
      "string.pattern.base": "WhatsApp number must be 10 digits",
      "any.required": "WhatsApp number is required",
    }),
});