export function resetReservationForm(form, message) {

    // Reset all form fields
    form.reset();

    // Set minimum date to today
    const dateInput = form.querySelector("#date");

    if (dateInput) {
        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;
    }

    // Clear message after reset
    message.textContent = "";
}