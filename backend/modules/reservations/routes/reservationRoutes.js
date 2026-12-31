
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

// Create reservation
router.post("/", createReservationLimiter, createReservation);

// Get all reservations

router.get("/", authenticateAdmin, getAllReservations);

// // Cancel reservation
// router.patch("/:id/cancel", cancelReservation);

// // Update reservation status
// router.patch("/:id/status", updateReservationStatus);

// // Edit reservation
// router.put("/:id", updateReservation);

export default router;
