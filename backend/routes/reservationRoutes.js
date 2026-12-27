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

export default router;