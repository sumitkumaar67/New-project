import express from "express";
import { wrapAsync } from "../utilis/wrapAsync.js";
import {
  addExam,
  addChapter,
  addSubject,
  updateChapter,
  updateSubject,
  updateExam,
  deleteChapter,
  deleteExam,
  deleteSubject,
  addResource,
  updateResource,
  deleteResource,
} from "../controllers/adminController.js";
import { requireAuth, requireAdmin,requireApprovedMentorOrAdmin } from "../middleware/verifyUser.js";
import { objectIdSchema, validateParams,validateResource,resourceSchema } from "../validators/contentValidator.js";

const router = express.Router();

router.post("/exams", requireAuth, requireAdmin, wrapAsync(addExam));
router.put("/exams/:id", requireAuth, requireAdmin,validateParams(objectIdSchema), wrapAsync(updateExam));
router.delete("/exams/:id", requireAuth, requireAdmin,validateParams(objectIdSchema), wrapAsync(deleteExam));

router.post("/subjects", requireAuth, requireAdmin, wrapAsync(addSubject));
router.put("/subjects/:id", requireAuth, requireAdmin,validateParams(objectIdSchema), wrapAsync(updateSubject));
router.delete("/subjects/:id", requireAuth, requireAdmin,validateParams(objectIdSchema), wrapAsync(deleteSubject));

router.post("/chapters", requireAuth, requireAdmin, wrapAsync(addChapter));
router.put("/chapters/:id", requireAuth, requireAdmin,validateParams(objectIdSchema), wrapAsync(updateChapter));
router.delete("/chapters/:id", requireAuth, requireAdmin,validateParams(objectIdSchema), wrapAsync(deleteChapter));

//admin or mentor

router.post("/chapters/:id/resources",requireAuth,requireApprovedMentorOrAdmin,validateParams(objectIdSchema), validateResource(resourceSchema),wrapAsync(addResource));
router.put("/resources/:id", requireAuth,validateParams(objectIdSchema), validateResource(resourceSchema), wrapAsync(updateResource));
router.delete("/resources/:id", requireAuth,validateParams(objectIdSchema), wrapAsync(deleteResource));
export default router;