import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).required(),
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid("student", "mentor").required(),
  exam: Joi.string()
    .valid("Jee", "Neet", "Cee", "Ioe", "None", "All", "Compex")
    .optional(),
}).required();

export const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required(),
}).required();

export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  };

  req.body = value;
  next();
};