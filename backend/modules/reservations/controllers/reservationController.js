
import {
    createReservationService,
    getAllReservationsService,
    cancelReservationService,
    updateReservationStatusService,
    updateReservationService
} from "../services/reservationService.js";
import { validateReservationData } from "../validations/reservationValidation.js";
import { isValidReservationId } from "../utils/reservationHelpers.js";


// Create a new reservation
export async function createReservation(req, res, next) {
    try {
        // Validate request body
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid request body."
            });
        }
        const {
            customer_name,
            email,
            reservation_date,
            reservation_time,
            guests
        } = req.body;

        // Validate reservation data
        const validationError = validateReservationData({
            customer_name,
            email,
            reservation_date,
            reservation_time,
            guests
        });

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        // Convert guests into number
        const guestCount = Number(guests);

        // Save reservation using Service
        const reservationId = await createReservationService({
            customer_name: String(customer_name).trim(),
            email: String(email).trim().toLowerCase(),
            reservation_date,
            reservation_time,
            guests: guestCount
        });

        // Send success response
        return res.status(201).json({
            success: true,
            message: "Reservation created successfully!",
            reservationId
        });

    } catch (error) {
        return next(error);
    }
}

// Get all reservations
export async function getAllReservations(req, res, next) {
    try {

        const reservations = await getAllReservationsService();

        return res.status(200).json({
            success: true,
            totalReservations: reservations.length,
            reservations: reservations
        });

    } catch (error) {
        return next(error);
    }
}



// Cancel a reservation
export async function cancelReservation(req, res, next) {
    try {
        const { id } = req.params;

        // Validate reservation ID
        if (!isValidReservationId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation ID"
            });
        }

        const affectedRows = await cancelReservationService(id);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Reservation not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Reservation cancelled successfully!"
        });

    } catch (error) {
        return next(error);
    }
}

//pdate Reservation Status Controller

// Update reservation status
export async function updateReservationStatus(req, res, next) {
    try {
        // Validate request body
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid request body."
            });
        }


        const { id } = req.params;
        const { status } = req.body;

        // Normalize reservation status
        const normalizedStatus =
            typeof status === "string" ? status.trim().toLowerCase() : "";

        // Validate reservation ID
        if (!isValidReservationId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation ID"
            });
        }

        // Allowed reservation statuses
        const allowedStatuses = ["confirmed", "completed"];

        if (!allowedStatuses.includes(normalizedStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation status"
            });
        }

        const affectedRows = await updateReservationStatusService(id, normalizedStatus);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Active reservation not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: `Reservation marked as ${normalizedStatus}`
        });

    } catch (error) {
        return next(error);
    }
}


//Update Reservation Controller

// Update an existing reservation
export async function updateReservation(req, res, next) {
    try {

        // Validate request body
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid request body."
            });
        }
        const { id } = req.params;

        const {
            customer_name,
            email,
            reservation_date,
            reservation_time,
            guests
        } = req.body;

        // Validate reservation ID
        if (!isValidReservationId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation ID"
            });
        }

        // Validate reservation data
        const validationError = validateReservationData({
            customer_name,
            email,
            reservation_date,
            reservation_time,
            guests
        });

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        // Convert guests into number
        const guestCount = Number(guests);

        // Update reservation using Service
        const updateResult = await updateReservationService(id, {
            customer_name: String(customer_name).trim(),
            email: String(email).trim().toLowerCase(),
            reservation_date,
            reservation_time,
            guests: guestCount
        });

        // Check duplicate reservation slot
        if (updateResult.conflict) {
            return res.status(409).json({
                success: false,
                message: "This time slot is already booked. Please select another time."
            });
        }

        // Check whether reservation exists
        if (updateResult.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Active reservation not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Reservation updated successfully!"
        });

    } catch (error) {
        return next(error);
    }
}
