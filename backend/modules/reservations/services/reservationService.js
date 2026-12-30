
import db from "../../../config/db.js";

// Create reservation in database
export async function createReservationService(reservationData) {
    const {
        customer_name,
        email,
        reservation_date,
        reservation_time,
        guests
    } = reservationData;

    // Check duplicate reservation
    const [existingReservations] = await db.query(
        `SELECT id FROM reservations
         WHERE reservation_date = ?
         AND reservation_time = ?
         AND status != 'cancelled'`,
        [reservation_date, reservation_time]
    );

    if (existingReservations.length > 0) {
        const error = new Error(
            "This time slot is already booked. Please select another time."
        );

        error.statusCode = 409;
        throw error;
    }

    // Insert reservation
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

    return result.insertId;
}

// Get all reservations from database
export async function getAllReservationsService() {
    const [rows] = await db.query(
        "SELECT * FROM reservations ORDER BY created_at DESC"
    );

    return rows;
}


// Cancel reservation in database
export async function cancelReservationService(id) {
    const [result] = await db.query(
        "UPDATE reservations SET status = ? WHERE id = ?",
        ["cancelled", id]
    );

    return result.affectedRows;
}


// Update reservation status in database
export async function updateReservationStatusService(id, status) {
    const [result] = await db.query(
        `UPDATE reservations
         SET status = ?
         WHERE id = ? AND status != 'cancelled'`,
        [status, id]
    );

    return result.affectedRows;
}

// Update reservation in database
export async function updateReservationService(id, reservationData) {
    const {
        customer_name,
        email,
        reservation_date,
        reservation_time,
        guests
    } = reservationData;

    // Check duplicate reservation slot
    const [existingReservations] = await db.query(
        `SELECT id FROM reservations
         WHERE reservation_date = ?
         AND reservation_time = ?
         AND status != 'cancelled'
         AND id != ?`,
        [reservation_date, reservation_time, id]
    );

    if (existingReservations.length > 0) {
        return { conflict: true };
    }

    // Update reservation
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

    return {
        conflict: false,
        affectedRows: result.affectedRows
    };
}