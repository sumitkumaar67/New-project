import rateLimit from "express-rate-limit";

export const authRateLimiter = rateLimit({
  windowMs: 2 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login or registration attempts. Try again in 5 minutes.",
  },
});