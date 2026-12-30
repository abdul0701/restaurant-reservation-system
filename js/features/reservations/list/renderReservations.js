import { escapeHTML } from "../utils/escapeHTML.js";
export function renderReservations(listElement, reservations) {
    if (!listElement) {
        console.error("Reservation list element not found.");
        return;
    }

    if (!Array.isArray(reservations)) {
        listElement.textContent = "Invalid reservation data.";
        return;
    }

    if (!Array.isArray(reservations) || reservations.length === 0) {
        listElement.textContent =
            "No reservations found for this status.";
        return;
    }

    listElement.innerHTML = reservations.map(reservation => `
        <div>
            <h3>${escapeHTML(reservation.customer_name)}</h3>

            <p>Email: ${escapeHTML(reservation.email)}</p>
            <p>Date: ${escapeHTML(reservation.reservation_date)}</p>
            <p>Time: ${escapeHTML(reservation.reservation_time)}</p>
            <p>Guests: ${escapeHTML(reservation.guests)}</p>
            <p>Status: ${escapeHTML(reservation.status)}</p>

            ${reservation.status !== "cancelled"
            ? `
                        <button type="button"
                            class="editReservation"
                            data-id="${escapeHTML(reservation.id)}">
                            Edit Booking
                        </button>

                        <button type="button"
                        class="cancelReservation"
                        data-id="${escapeHTML(reservation.id)}">
                        Cancel Booking
                        </button>

                        ${reservation.status === "confirmed"
                ? `<button type="button"
                                    class="completeReservation"
                                    data-id="${escapeHTML(reservation.id)}">
                                    Mark Completed
                                   </button>`
                : "<p>Visit Completed</p>"
            }
                    `
            : "<p>Booking Cancelled</p>"
        }
        </div>
        <hr>
    `).join("");
}
