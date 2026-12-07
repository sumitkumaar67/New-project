import express from "express";
import { requireAuth } from "../middleware/verifyUser.js";
import { getRecentActivity } from "../controllers/recentController.js";
import { wrapAsync } from "../utilis/wrapAsync.js";

const router = express.Router();

router.get("/recent", requireAuth,wrapAsync(getRecentActivity));

export default router;