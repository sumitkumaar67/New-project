import express from "express";
import { requireAuth } from "../middleware/verifyUser.js";
import {wrapAsync} from "../utilis/wrapAsync.js"
import {showExamCards,showSubjects,fetchAllChapters, fetchChapter,fetchChapterResources} from "../controllers/contentController.js";

const router = express.Router();

router.get("/exam",wrapAsync(requireAuth),wrapAsync(showExamCards));
router.get("/exam/:id/subject",wrapAsync(requireAuth),wrapAsync(showSubjects));
router.get("/subject/:id/chapters", wrapAsync(requireAuth), wrapAsync(fetchAllChapters));
router.get("/chapter/:id", wrapAsync(requireAuth), wrapAsync(fetchChapter));
router.get("/chapters/:id/resources", wrapAsync(requireAuth),wrapAsync(fetchChapterResources));


export default router;