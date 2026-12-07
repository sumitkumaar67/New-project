import mongoose from "mongoose";

const recentActivitySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    chapter: { type: mongoose.Schema.Types.ObjectId, ref: "Chapter", required: true },
    lastOpenedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// one record per student per chapter
recentActivitySchema.index({ user: 1, chapter: 1 }, { unique: true });
// fast "latest N for this user" query
recentActivitySchema.index({ user: 1, lastOpenedAt: -1 });

export default mongoose.model("RecentActivity", recentActivitySchema);