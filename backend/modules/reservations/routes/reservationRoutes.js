
import express from "express";
import { createReservationLimiter } from "../../../middleware/rateLimiter.js";
import { authenticateAdmin } from "../../../middleware/authenticateAdmin.js";

import {
    createReservation,
    getAllReservations,
    cancelReservation,
    updateReservationStatus,
    updateReservation
} from "../controllers/reservationController.js";

const router = express.Router();

// Public customer booking API
router.post("/", createReservationLimiter, createReservation);

// Admin-only reservations API
router.get("/", authenticateAdmin, getAllReservations);

// Admin APIs - enable after authentication integration.
// router.patch("/:id/cancel", authenticateAdmin, cancelReservation);
// router.patch("/:id/status", authenticateAdmin, updateReservationStatus);
// router.put("/:id", authenticateAdmin, updateReservation);

export default router;
