export function initializeReservationForm() {

    const form = document.getElementById("reservationForm");
    const message = document.getElementById("message");
    const dateInput = document.getElementById("date");
    const guestsInput = document.getElementById("guests");

    if (!form || !message || !dateInput || !guestsInput) {
        console.error("Reservation form elements not found!");
        return null;
    }

    const today = new Date().toISOString().split("T")[0];

    dateInput.min = today;

    return {
        form,
        message,
        dateInput,
        guestsInput,
        today
    };
}