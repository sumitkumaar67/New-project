import mongoose from "mongoose";

const Schema = mongoose.Schema;

const imageSchema = new Schema(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },

    publicId: {
      type: String,
      required: true,
      trim: true,
    },

    fileName: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    _id: false,
  }
);

const studentProfileSchema = new Schema(
  {
    bio: {
      type: String,
      trim: true,
      default: "",
    },

    college: {
      type: String,
      trim: true,
    },

    whatsapp: {
      type: String,
      trim: true,
      required: true,
      match: [/^\d{10}$/, "WhatsApp number must be 10 digits"],
    },

    photo: {
      type: imageSchema,
      default: undefined,
    },

    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("StudentProfile", studentProfileSchema);