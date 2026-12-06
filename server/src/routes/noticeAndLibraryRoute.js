import express from "express";
import { requireAuth } from "../middleware/verifyUser.js";
import { wrapAsync } from "../utilis/wrapAsync.js";
import {fetchNotices,fetchLibraryItems,} from "../controllers/LibraryandNoticeController.js"

const router = express.Router();

router.get("/notices", wrapAsync(fetchNotices));
router.get("/library/items",requireAuth,wrapAsync(fetchLibraryItems));

export default router;