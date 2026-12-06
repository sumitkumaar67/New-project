import mongoose from "mongoose";

const Schema = mongoose.Schema;

const connectionRequestSchema = new Schema(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    mentor: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "declined"],
      default: "pending",
    },

    message: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

connectionRequestSchema.index(
  { student: 1, mentor: 1 },
  { unique: true }
);

export default mongoose.model(
  "ConnectionRequest",
  connectionRequestSchema
);