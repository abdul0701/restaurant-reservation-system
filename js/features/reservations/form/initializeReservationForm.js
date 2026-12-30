export function initializeReservationForm() {

    const form = document.getElementById("reservationForm");
    const message = document.getElementById("message");
    const dateInput = document.getElementById("date");
    const guestsInput = document.getElementById("guests");

    if (!form || !message || !dateInput || !guestsInput) {
        console.error("Reservation form elements not found!");
        return null;
    }

    const currentDate = new Date();

    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");

    const today = `${year}-${month}-${day}`;

    dateInput.min = today;

    return {
        form,
        message,
        dateInput,
        guestsInput,
        today
    };
}