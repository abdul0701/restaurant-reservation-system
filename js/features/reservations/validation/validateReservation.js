
export function validateReservation(reservationData) {

    if (!reservationData || typeof reservationData !== "object" || Array.isArray(reservationData)) {
        return "Invalid reservation data.";
    }

    const {
        customer_name,
        email,
        reservation_date,
        reservation_time,
        guests
    } = reservationData;

    // Required fields validation
    if (
        !String(customer_name ?? "").trim() ||
        !String(email ?? "").trim() ||
        !reservation_date ||
        !reservation_time ||
        guests === "" ||
        guests === null ||
        guests === undefined
    ) {
        return "Please fill in all fields.";
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(String(email).trim())) {
        return "Please enter a valid email address.";
    }

    // Guest validation
    const guestCount = Number(guests);

    if (
        !Number.isInteger(guestCount) ||
        guestCount < 1 ||
        guestCount > 20
    ) {
        return "Guests must be between 1 and 20.";
    }

    // Date and time validation
    // Strict date and time validation
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (
        !datePattern.test(reservation_date) ||
        !timePattern.test(reservation_time)
    ) {
        return "Please enter a valid reservation date and time.";
    }

    const [year, month, day] = reservation_date
        .split("-")
        .map(Number);

    const [hour, minute] = reservation_time
        .split(":")
        .map(Number);

    const selectedDateTime = new Date(
        year,
        month - 1,
        day,
        hour,
        minute
    );

    // Check whether date is actually valid
    if (
        selectedDateTime.getFullYear() !== year ||
        selectedDateTime.getMonth() !== month - 1 ||
        selectedDateTime.getDate() !== day
    ) {
        return "Please enter a valid reservation date.";
    }

    // Past date and time validation
    if (selectedDateTime < new Date()) {
        return "Please select a future date and time.";
    }

    return null;
}
