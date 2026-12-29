import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const {
            customer_name,
            email,
            reservation_date,
            reservation_time,
            guests
        } = req.body;

        // Check existing reservation for the same date and time
const [existingReservations] = await db.query(
    `SELECT id FROM reservations
     WHERE reservation_date = ?
     AND reservation_time = ?
     AND status != 'cancelled'`,
    [reservation_date, reservation_time]
);

if (existingReservations.length > 0) {
    return res.status(409).json({
        success: false,
        message: "This time slot is already booked. Please select another time."
    });
}

        const sql = `
            INSERT INTO reservations
            (customer_name, email, reservation_date, reservation_time, guests)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [result] = await db.query(sql, [
            customer_name,
            email,
            reservation_date,
            reservation_time,
            guests
        ]);

        res.status(201).json({
            success: true,
            message: "Reservation created successfully!",
            reservationId: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Reservation failed"
        });
    }
});

// Get all reservations
router.get("/", async (req, res) => {
    try {
        const [reservations] = await db.query(
            "SELECT * FROM reservations ORDER BY created_at DESC"
        );

        res.status(200).json({
            success: true,
            totalReservations: reservations.length,
            reservations: reservations
        });

    } catch (error) {
        console.error("Fetch reservations error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch reservations"
        });
    }
});

//..........
// Cancel a reservation
router.patch("/:id/cancel", async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) < 1) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation ID"
            });
        }

        const [result] = await db.query(
            "UPDATE reservations SET status = ? WHERE id = ?",
            ["cancelled", id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Reservation not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Reservation cancelled successfully!"
        });

    } catch (error) {
        console.error("Cancel reservation error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to cancel reservation"
        });
    }
});

//...............


 // Update reservation status
router.patch("/:id/status", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) < 1) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation ID"
            });
        }

        const allowedStatuses = ["confirmed", "completed"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation status"
            });
        }

        const [result] = await db.query(
            `UPDATE reservations
             SET status = ?
             WHERE id = ? AND status != 'cancelled'`,
            [status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Active reservation not found"
            });
        }

        res.status(200).json({
            success: true,
            message: `Reservation marked as ${status}`
        });

    } catch (error) {
        console.error("Status update error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to update reservation status"
        });
    }
});


//............update api  
// Update an existing reservation
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const {
            customer_name,
            email,
            reservation_date,
            reservation_time,
            guests
        } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) < 1) {
            return res.status(400).json({
                success: false,
                message: "Invalid reservation ID"
            });
        }

        if (
            !customer_name ||
            !email ||
            !reservation_date ||
            !reservation_time ||
            !Number.isInteger(Number(guests)) ||
            Number(guests) < 1 ||
            Number(guests) > 20
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid reservation details"
            });
        }

        // Check whether another active reservation uses this slot
const [existingReservations] = await db.query(
    `SELECT id FROM reservations
     WHERE reservation_date = ?
     AND reservation_time = ?
     AND status != 'cancelled'
     AND id != ?`,
    [reservation_date, reservation_time, id]
);

if (existingReservations.length > 0) {
    return res.status(409).json({
        success: false,
        message: "This time slot is already booked. Please select another time."
    });
}


        const [result] = await db.query(
            `UPDATE reservations
             SET customer_name = ?,
                 email = ?,
                 reservation_date = ?,
                 reservation_time = ?,
                 guests = ?
             WHERE id = ? AND status != 'cancelled'`,
            [
                customer_name,
                email,
                reservation_date,
                reservation_time,
                guests,
                id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Active reservation not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Reservation updated successfully!"
        });

    } catch (error) {
        console.error("Update reservation error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to update reservation"
        });
    }
});

export default router;