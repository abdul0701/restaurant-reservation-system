export function validateReservation(reservationData) {

    const {
        customer_name,
        email,
        reservation_date,
        reservation_time,
        guests
    } = reservationData;

    // Required fields validation
    if (
        !customer_name ||
        !email ||
        !reservation_date ||
        !reservation_time ||
        !guests
    ) {
        return "Please fill in all fields.";
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return "Please enter a valid email address.";
    }

    // Guest validation
    if (
    !Number.isInteger(Number(guests)) ||
    Number(guests) < 1 ||
    Number(guests) > 20
) {
    return "Guests must be between 1 and 20.";
}

    // Past date validation
    const selectedDate = new Date(
        `${reservation_date}T00:00:00`
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        return "Past date reservations are not allowed.";
    }

    // Past time validation
    const now = new Date();

    const selectedDateTime = new Date(
        `${reservation_date}T${reservation_time}:00`
    );

    if (selectedDateTime < now) {
        return "Please select a future date and time.";
    }

    return null;
}