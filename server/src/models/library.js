import mongoose from "mongoose";

const libraryItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    url: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    tags: {
      type: [
        {
          type: String,
          trim: true,
          lowercase: true,
        },
      ],
      required: true,
      validate: {
        validator: (tags) => Array.isArray(tags) && tags.length > 0,
        message: "At least one tag is required",
      },
    },

    order: {
      type: Number,
      default: 0,
    },

    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

libraryItemSchema.index({ tags: 1, order: 1 });

export default mongoose.model("LibraryItem", libraryItemSchema);