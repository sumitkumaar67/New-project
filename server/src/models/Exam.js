import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
  {
    name: {
         type: String,
          required: true,
           unique: true,
            trim: true 
        },
    description: {
         type: String,
          trim: true,
           default: "" 
        },
    order: {
         type: Number,
          default: 0 
        },
  },
  {
     timestamps: true
     }
);

export default mongoose.model("Exam", examSchema);