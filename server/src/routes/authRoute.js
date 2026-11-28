import express from "express";
import { registerUser, loginUser, me } from "../controllers/authenticate.js";
import { requireAuth } from "../middleware/verifyUser.js";
import { registerSchema, loginSchema, validate } from "../validators/authValidator.js";
import { authRateLimiter } from "../middleware/authRateLimiter.js";

const router = express.Router();

router.post("/register", validate(registerSchema),authRateLimiter, registerUser);
router.post("/login", validate(loginSchema),authRateLimiter, loginUser);
router.get("/me", requireAuth, me);

export default router;