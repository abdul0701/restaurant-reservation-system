
export function initializeReservation() {
    const form = document.getElementById("reservationForm");
    const message = document.getElementById("message");

    if (!form || !message) {
        console.error("Reservation form not found!");
        return;
    }

    const dateInput = document.getElementById("date");
    const guestsInput = document.getElementById("guests");

    // Prevent booking for past dates
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const date = dateInput.value;
        const time = document.getElementById("time").value;
        const guests = Number(guestsInput.value);

        if (!name || !email || !date || !time) {
            message.textContent = "Please fill all required fields.";
            return;
        }

        if (date < today) {
            message.textContent = "Please select a future date.";
            return;
        }

        if (guests < 1 || guests > 20) {
            message.textContent = "Guests must be between 1 and 20.";
            return;
        }

        message.textContent =
            `Thank you ${name}! Your reservation request has been received.`;

        console.log({
            name,
            email,
            date,
            time,
            guests
        });

        form.reset();
        dateInput.min = today;
    });
}
