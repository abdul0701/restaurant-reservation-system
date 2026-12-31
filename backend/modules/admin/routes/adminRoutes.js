import express from "express";

import { adminLogin } from "../controllers/adminController.js";
import { validateAdminLogin } from "../validations/adminValidation.js";
import { adminLoginLimiter } from "../../../middleware/rateLimiter.js";

const router = express.Router();

// Admin Login API
router.post(
    "/login",
    adminLoginLimiter,
    validateAdminLogin,
    adminLogin
);

export default router;