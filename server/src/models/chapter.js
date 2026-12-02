import mongoose from "mongoose";
import Subject from "./subject.js";

const chapterSchema = new mongoose.Schema(
  {
    title: { 
        type: String,
         required: true,
          trim: true 
        },
    subject: {
         type: mongoose.Schema.Types.ObjectId, 
         ref: "Subject", 
         required: true
         },
    order: {
         type: Number,
          default: 0
         },
  },
  { timestamps: true }
);

chapterSchema.index({ subject: 1, title: 1 }, { unique: true });

export default mongoose.model("Chapter", chapterSchema);