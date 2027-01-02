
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

    // Fetch existing reservation
    const [rows] = await db.query(
        `SELECT
            id,
            customer_name,
            email,
            DATE_FORMAT(reservation_date, '%Y-%m-%d') AS reservation_date,
            TIME_FORMAT(reservation_time, '%H:%i:%s') AS reservation_time,
            guests,
            status
         FROM reservations
         WHERE id = ? AND status != 'cancelled'`,
        [id]
    );

    if (rows.length === 0) {
        return { conflict: false, affectedRows: 0 };
    }

    const existing = rows[0];

    // Merge submitted fields with existing values
    const updated = {
        customer_name: reservationData.customer_name ?? existing.customer_name,
        email: reservationData.email ?? existing.email,
        reservation_date: reservationData.reservation_date ?? existing.reservation_date,
        reservation_time: reservationData.reservation_time ?? existing.reservation_time,
        guests: reservationData.guests ?? existing.guests
    };

    // Identify only changed fields
    const fields = [];
    const values = [];

    for (const key of Object.keys(updated)) {

        let oldValue = existing[key];
        let newValue = updated[key];

        if (key === "reservation_time") {
            oldValue = String(oldValue).slice(0, 5);
            newValue = String(newValue).slice(0, 5);
        }

        if (String(oldValue) !== String(newValue)) {
            fields.push(`${key} = ?`);
            values.push(updated[key]);
        }
    }

    // No changes submitted
    if (fields.length === 0) {
        return {
            conflict: false,
            affectedRows: 1,
            unchanged: true
        };
    }

    // Check duplicate reservation slot
    if (
        updated.reservation_date !== existing.reservation_date ||
        String(updated.reservation_time).slice(0, 5) !==
        String(existing.reservation_time).slice(0, 5)
    ) {
        const [conflicts] = await db.query(
            `SELECT id FROM reservations
             WHERE reservation_date = ?
             AND reservation_time = ?
             AND status != 'cancelled'
             AND id != ?`,
            [
                updated.reservation_date,
                updated.reservation_time,
                id
            ]
        );

        if (conflicts.length > 0) {
            return { conflict: true };
        }
    }

    // Update only changed columns
    const [result] = await db.query(
        `UPDATE reservations
         SET ${fields.join(", ")}
         WHERE id = ? AND status != 'cancelled'`,
        [...values, id]
    );

    return {
        conflict: false,
        affectedRows: result.affectedRows
    };
}
