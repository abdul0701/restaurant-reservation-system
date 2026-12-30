
export function resetReservationForm(form, message) {

    // Check whether form exists
    if (!form) {
        console.error("Reservation form element not found.");
        return;
    }

    // Reset all form fields
    form.reset();

    // Set minimum date to today
    const dateInput = form.querySelector("#date");

    if (dateInput) {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        dateInput.min = `${year}-${month}-${day}`;
    }

    // Clear message after reset
    if (message) {
        message.textContent = "";
    }
}
