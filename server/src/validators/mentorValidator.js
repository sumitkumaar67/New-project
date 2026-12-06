import Joi from "joi";

const visibilitySchema = Joi.string()
  .valid("connected", "hidden")
  .default("hidden");

export const mentorProfileSchema = Joi.object({
  bio: Joi.string().trim().allow("").default(""),

  achievement: Joi.string().trim().allow("").default(""),

  college: Joi.string().trim().min(1).required(),

  whatsapp: Joi.object({
    number: Joi.string()
      .trim()
      .pattern(/^\d{10}$/)
      .allow("")
      .messages({
        "string.pattern.base": "WhatsApp number must be 10 digits",
      }),
    visibility: visibilitySchema,
  }).optional(),

  contactEmail: Joi.object({
    email: Joi.string().trim().lowercase().email().allow(""),
    visibility: visibilitySchema,
  }).optional(),

  instaHandle: Joi.object({
    handle: Joi.string().trim().allow(""),
    visibility: visibilitySchema,
  }).optional(),

  linkedin: Joi.object({
    url: Joi.string().trim().uri({ scheme: ["https"] }).allow(""),
    visibility: visibilitySchema,
  }).optional(),
});

