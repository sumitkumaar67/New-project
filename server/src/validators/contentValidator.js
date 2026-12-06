import Joi from "joi";

export const objectIdSchema = Joi.object({
    id:Joi.string()
          .pattern(/^[a-fA-F0-9]{24}$/)
          .required()
});

const youtubeHosts = [
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
];

const httpsUrl = Joi.string()
  .uri({ scheme: ["https"] })
  .required();

const youtubeUrl = Joi.string()
  .uri({ scheme: ["https"] })
  .custom((value, helpers) => {
    const hostname = new URL(value).hostname.toLowerCase();

    if (!youtubeHosts.includes(hostname)) {
      return helpers.error("any.invalid");
    }

    return value;
  })
  .messages({
    "any.invalid": "Lecture URL must be an HTTPS YouTube link",
  })
  .required();

export const resourceSchema = Joi.object({
  type: Joi.string()
    .trim()
    .valid("lecture", "note", "exercise")
    .required(),

  title: Joi.string()
    .trim()
    .min(1)
    .required(),

  url: Joi.when("type", {
    is: "lecture",
    then: youtubeUrl,
    otherwise: httpsUrl,
  }),

  source: Joi.string()
    .trim()
    .allow("")
    .default(""),

  order: Joi.number()
    .integer()
    .min(0)
    .default(0),
});

export const validateResource = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  }

  req.body = value;
  next();
};

export const validateParams = (schema)=>(req,res,next)=> {
 const {error, value} = schema.validate(req.params);

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  };
  req.params = value;
  next();
}

const googleDriveUrl = Joi.string()
  .uri({ scheme: ["https"] })
  .custom((value, helpers) => {
    const hostname = new URL(value).hostname.toLowerCase();

    const allowedHosts = [
      "drive.google.com",
      "docs.google.com",
    ];

    if (!allowedHosts.includes(hostname)) {
      return helpers.error("any.invalid");
    }

    return value;
  })
  .messages({
    "any.invalid":
      "Library URL must be an HTTPS Google Drive or Google Docs link",
  })
  .required();

export const noticeSchema = Joi.object({
  title: Joi.string()
    .trim()
    .min(1)
    .required(),

  message: Joi.string()
    .trim()
    .min(1)
    .required(),

  image: Joi.object({
    url: Joi.string()
      .uri({ scheme: ["https"] })
      .required(),

    publicId: Joi.string()
      .trim()
      .required(),

    fileName: Joi.string()
      .trim()
      .allow("")
      .default(""),
  }).optional(),
});

export const libraryItemSchema = Joi.object({
  title: Joi.string()
    .trim()
    .min(1)
    .required(),

  url: googleDriveUrl,

  description: Joi.string()
    .trim()
    .allow("")
    .default(""),

  tags: Joi.array()
    .items(
      Joi.string()
        .trim()
        .lowercase()
        .min(1)
    )
    .min(1)
    .unique()
    .required(),

  order: Joi.number()
    .integer()
    .min(0)
    .default(0),
});

export const validateBody = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  }

  req.body = value;
  next();
};
