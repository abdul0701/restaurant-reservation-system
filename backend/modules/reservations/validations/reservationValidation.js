// Validate reservation data
export function validateReservationData(reservationData) {
    const {
        customer_name,
        email,
        reservation_date,
        reservation_time,
        guests
    } = reservationData;

    // Validate input data types
    if (
        typeof customer_name !== "string" ||
        typeof email !== "string" ||
        typeof reservation_date !== "string" ||
        typeof reservation_time !== "string"
    ) {
        return "Invalid reservation data.";
    }

    // Check required fields
    if (
        !String(customer_name ?? "").trim() ||
        !String(email ?? "").trim() ||
        !reservation_date ||
        !reservation_time ||
        guests === "" ||
        guests === null ||
        guests === undefined
    ) {
        return "Please fill in all reservation fields.";
    }

    // Validate customer name
    if (!/[a-zA-Z]/.test(customer_name)) {
        return "Please enter a valid customer name.";
    }

    // Validate customer name and email length
    if (customer_name.trim().length > 100) {
        return "Customer name cannot exceed 100 characters.";
    }

    if (email.trim().length > 150) {
        return "Email cannot exceed 150 characters.";
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim().toLowerCase())) {
        return "Please enter a valid email address.";
    }
    // Validate guest count data type
    if (
        typeof guests !== "number" &&
        typeof guests !== "string"
    ) {
        return "Invalid guest count.";
    }
    // Validate guest count
    const guestCount = Number(guests);

    if (
        !Number.isInteger(guestCount) ||
        guestCount < 1 ||
        guestCount > 20
    ) {
        return "Guests must be between 1 and 20.";
    }

    // Validate date format
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (!datePattern.test(reservation_date)) {
        return "Please enter a valid reservation date.";
    }

    // Validate actual calendar date
    const [year, month, day] = reservation_date.split("-").map(Number);

    const selectedDate = new Date(year, month - 1, day);

    if (
        selectedDate.getFullYear() !== year ||
        selectedDate.getMonth() !== month - 1 ||
        selectedDate.getDate() !== day
    ) {
        return "Invalid calendar date.";
    }

    // Reject past dates
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        return "Reservation date cannot be in the past.";
    }
    const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (!timePattern.test(reservation_time)) {
        return "Please enter a valid reservation time.";
    }


    // Reject past reservation times on the current date
    const now = new Date();

    if (selectedDate.getTime() === today.getTime()) {
        const [hours, minutes] = reservation_time.split(":").map(Number);

        const selectedTime = new Date();
        selectedTime.setHours(hours, minutes, 0, 0);

        if (selectedTime <= now) {
            return "Reservation time cannot be in the past.";
        }
    }
    // Validate reservation time


    return null;
}