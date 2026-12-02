import express from "express";
import { registerUser, loginUser, me } from "../controllers/authenticate.js";
import { requireAuth } from "../middleware/verifyUser.js";
import { registerSchema, loginSchema, validate } from "../validators/authValidator.js";
import { authRateLimiter } from "../middleware/authRateLimiter.js";
import {wrapAsync} from "../utilis/wrapAsync.js"

const router = express.Router();

router.post("/register", validate(registerSchema),authRateLimiter, wrapAsync(registerUser));
router.post("/login", validate(loginSchema),authRateLimiter, wrapAsync(loginUser));
router.get("/me", wrapAsync(requireAuth), me);

export default router;