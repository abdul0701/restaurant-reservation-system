
import express from "express";

import {
    adminLogin,
    getAdminSession
} from "../controllers/adminController.js";

import { validateAdminLogin } from "../validations/adminValidation.js";
import { adminLoginLimiter } from "../../../middleware/rateLimiter.js";
import { authenticateAdmin } from "../../../middleware/authenticateAdmin.js";

const router = express.Router();

// Admin Login API
router.post(
    "/login",
    adminLoginLimiter,
    validateAdminLogin,
    adminLogin
);

// Verify Admin Session API
router.get(
    "/me",
    authenticateAdmin,
    getAdminSession
);

export default router;
