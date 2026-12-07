import RecentActivity from "../models/recentActivity.js";

// Called when a student opens a chapter. Creates the record or refreshes its time.
export const trackRecentChapter = (userId, chapterId) =>
  RecentActivity.findOneAndUpdate(
    { user: userId, chapter: chapterId },
    { lastOpenedAt: new Date() },
    { upsert: true }
  );

// GET /api/recent?limit=5
export const getRecentActivity = async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 5, 10);

  const items = await RecentActivity.find({ user: req.user._id })
    .sort({ lastOpenedAt: -1 })
    .limit(limit)
    .populate({
      path: "chapter",
      select: "title subject",
      populate: {
        path: "subject",
        select: "name exam",
        populate: { path: "exam", select: "name" },
      },
    })
    .lean();

  // skip entries whose chapter was deleted later
  const data = items
    .filter((item) => item.chapter)
    .map((item) => ({
      chapterId: item.chapter._id,
      chapterTitle: item.chapter.title,
      subjectName: item.chapter.subject?.name ?? null,
      examName: item.chapter.subject?.exam?.name ?? null,
      lastOpenedAt: item.lastOpenedAt,
    }));

  res.status(200).json({
    success: true,
    data,
    message: "Recent activity fetched successfully",
  });
};