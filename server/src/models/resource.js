import mongoose from "mongoose";
import Chapter from "./chapter.js";
import User from "./users.js";

const resourceSchema = new mongoose.Schema(
  {
    chapter: {
         type: mongoose.Schema.Types.ObjectId, 
         ref: "Chapter",
          required: true 
        },
    type: {
         type: String, 
        enum: ["lecture", "note", "exercise"],
         required: true 
        },
    title: {
         type: String, 
         required: true,
          trim: true
         },
    url: {
         type: String,
          required: true,
           trim: true 
        },
    source: {
         type: String, 
         trim: true,
          default: ""
         },
    addedBy: {
         type: mongoose.Schema.Types.ObjectId, 
         ref: "User",
          required: true 
        },
    order: {
         type: Number, 
         default: 0
         },

  },
  { timestamps: true }
);

resourceSchema.index({ chapter: 1, type: 1, order: 1 });

export default mongoose.model("Resource", resourceSchema);