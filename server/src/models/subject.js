import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    name: { 
        type: String,
         required: true,
          trim: true
         },
    exam: {
         type: mongoose.Schema.Types.ObjectId, 
         ref: "Exam",
          required: true 
        },
    order: {
         type: Number, 
         default: 0
         },
  },
  { timestamps: true }
);

subjectSchema.index({ exam: 1, name: 1 }, { unique: true });

export default mongoose.model("Subject", subjectSchema);