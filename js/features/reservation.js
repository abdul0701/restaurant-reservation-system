
let editingReservationId = null;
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

    form.addEventListener("submit", async function (event) {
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
//  ''''''''''''''''''
message.textContent = "Submitting your reservation...";
//............Submit API update
try {
 const response = await fetch(
    editingReservationId
        ? `http://localhost:5001/api/reservations/${editingReservationId}`
        : "http://localhost:5001/api/reservations",
    {
        method: editingReservationId ? "PUT" : "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            customer_name: name,
            email,
            reservation_date: date,
            reservation_time: time,
            guests
        })
    }
);

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Booking failed");
    }

    if (editingReservationId) {
    message.textContent =
        `Thank you ${name}! Your reservation has been updated successfully.`;
} else {
    message.textContent =
        `Thank you ${name}! Your reservation is confirmed. Booking ID: ${result.reservationId}`;
}

editingReservationId = null;
form.reset();
dateInput.min = today;

await loadReservations();

} catch (error) {
    console.error("Reservation error:", error);

    message.textContent =
        "Unable to complete booking. Please try again.";
}
    });
}

//........
// Load all reservations for Admin Panel
export async function loadReservations() {

    const totalElement = document.getElementById("totalReservations");
    const listElement = document.getElementById("reservationsList");
    

    try {
        const response = await fetch(
            "http://localhost:5001/api/reservations"
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error("Failed to load reservations");
        }

        totalElement.textContent =
            `Total Reservations: ${result.totalReservations}`;

        if (result.reservations.length === 0) {
            listElement.textContent = "No reservations found.";
            return;
        }
//.............
  listElement.innerHTML = result.reservations.map(reservation => `
    <div>
        <h3>${reservation.customer_name}</h3>

        <p>Email: ${reservation.email}</p>
        <p>Date: ${reservation.reservation_date}</p>
        <p>Time: ${reservation.reservation_time}</p>
        <p>Guests: ${reservation.guests}</p>
        <p>Status: ${reservation.status}</p>

        ${
    reservation.status !== "cancelled"
        ? `
            <button type="button" class="editReservation"
                data-id="${reservation.id}">
                Edit Booking
            </button>

            <button type="button" class="cancelReservation"
                data-id="${reservation.id}">
                Cancel Booking
            </button>
          `
        : "<p>Booking Cancelled</p>"
}
    </div>
    <hr>
`).join("");
 //........... button click for canceling 
listElement.onclick = async function (event) {
//cancel button  
// Edit an existing reservation
const editButton = event.target.closest(".editReservation");

if (editButton) {
    const reservationId = editButton.dataset.id;
    editingReservationId = Number(reservationId);

    const response = await fetch(
        "http://localhost:5001/api/reservations"
    );

    const result = await response.json();

    const reservation = result.reservations.find(
        item => item.id === Number(reservationId)
    );

    if (!reservation) {
        alert("Reservation not found!");
        return;
    }

    document.getElementById("name").value =
        reservation.customer_name;

    document.getElementById("email").value =
        reservation.email;

    document.getElementById("date").value =
        String(reservation.reservation_date).split("T")[0];

    document.getElementById("time").value =
        String(reservation.reservation_time).slice(0, 5);

    document.getElementById("guests").value =
        reservation.guests;

    document.getElementById("message").textContent =
        "Editing reservation ID: " + reservationId;

    document.getElementById("reservation").scrollIntoView({
        behavior: "smooth"
    });

    return;
}

///.cancel code
    const button = event.target.closest(".cancelReservation");

    if (!button) return;

    const reservationId = button.dataset.id;

    const confirmCancel = confirm(
        "Are you sure you want to cancel this reservation?"
    );

    if (!confirmCancel) return;

    try {
        const response = await fetch(
            `http://localhost:5001/api/reservations/${reservationId}/cancel`,
            {
                method: "PATCH"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        alert("Reservation cancelled successfully!");

        loadReservations();

    } catch (error) {
        console.error("Cancellation error:", error);
        alert("Unable to cancel reservation.");
    }
};
//......
    } catch (error) {
        console.error("Admin panel error:", error);

        totalElement.textContent = "Unable to load reservations.";
        listElement.textContent = "Please try again later.";
    }
}