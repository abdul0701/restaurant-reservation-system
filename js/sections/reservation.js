export function Reservation() {
    return `
        <section id="reservation">
    <div class="reservation-header">
        <h2>Book Your Table</h2>

        <button
            type="button"
            id="closeAdminEditReservation"
            hidden
            aria-label="Close Edit Booking"
        >
            &times;
        </button>
    </div>

            <form id="reservationForm">

                <label for="name">Name:</label>
                <input type="text" id="name" required>

                <label for="email">Email:</label>
                <input type="email" id="email" required>

                <label for="date">Date:</label>
                <input type="date" id="date" required>

                <label for="time">Time:</label>
                <input type="time" id="time" required>

                <label for="guests">Guests:</label>
                <input
                    type="number"
                    id="guests"
                    min="1"
                    max="20"
                    value="2"
                    required
                >

                <button type="submit">Book Now</button>

                <button
                    type="button"
                    id="cancelEditButton"
                    hidden
                >
                    Cancel Edit
                </button>

            </form>

            <p id="message"></p>
        </section>
    `;
}