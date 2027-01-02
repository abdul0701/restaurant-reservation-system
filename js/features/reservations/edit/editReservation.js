
import { API_BASE_URL } from "../../../config/api.js";
import { handleReservationError } from "../errors/handleReservationError.js";

let reservationPlaceholder = null;

export function restoreReservationSection() {
    const reservationSection = document.getElementById("reservation");
    const container = document.getElementById("adminEditReservationContainer");

    if (!reservationSection || !container) return;

    if (reservationPlaceholder && reservationPlaceholder.parentNode) {
        reservationPlaceholder.parentNode.insertBefore(
            reservationSection,
            reservationPlaceholder
        );
        reservationPlaceholder.remove();
        reservationPlaceholder = null;
    }

    container.hidden = true;

    const heading = reservationSection.querySelector("h2");
    if (heading) heading.textContent = "Book Your Table";

    const closeButton = document.getElementById("closeAdminEditReservation");
    if (closeButton) closeButton.hidden = true;

    const cancelButton = document.getElementById("cancelEditButton");
    if (cancelButton) cancelButton.hidden = true;

    reservationSection.hidden = false;
}

export function initializeEditReservation(listElement, onEdit) {
    if (listElement.dataset.editHandlerInitialized === "true") return;
    listElement.dataset.editHandlerInitialized = "true";

    listElement.addEventListener("click", async function (event) {
        const editButton = event.target.closest(".editReservation");
        if (!editButton) return;

        const reservationId = Number(editButton.dataset.id);

        try {
            const token = sessionStorage.getItem("adminToken");
            if (!token) throw new Error("Please login as Admin first.");

            const response = await fetch(`${API_BASE_URL}/reservations`, {
                method: "GET",
                headers: { "Authorization": `Bearer ${token}` }
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to fetch reservations.");
            }

            const reservation = result.reservations.find(
                item => Number(item.id) === reservationId
            );

            if (!reservation) {
                alert("Reservation not found!");
                return;
            }

            const reservationSection = document.getElementById("reservation");
            const container = document.getElementById("adminEditReservationContainer");

            if (!reservationSection || !container) {
                throw new Error("Edit Booking form container not found.");
            }

            // Move the existing form into Admin Dashboard.
            if (!reservationPlaceholder) {
                reservationPlaceholder = document.createComment(
                    "Original reservation form position"
                );

                reservationSection.parentNode.insertBefore(
                    reservationPlaceholder,
                    reservationSection
                );
            }

            container.appendChild(reservationSection);
            container.hidden = false;
            reservationSection.hidden = false;

            // Fill selected reservation details.
            document.getElementById("name").value = reservation.customer_name;
            document.getElementById("email").value = reservation.email;
            document.getElementById("date").value =
                String(reservation.reservation_date).split("T")[0];
            document.getElementById("time").value =
                String(reservation.reservation_time).slice(0, 5);
            document.getElementById("guests").value = reservation.guests;

            const heading = reservationSection.querySelector("h2");
            if (heading) heading.textContent = "Edit Booking";

            const closeButton = document.getElementById("closeAdminEditReservation");
            if (closeButton) closeButton.hidden = false;

            const cancelButton = document.getElementById("cancelEditButton");
            if (cancelButton) cancelButton.hidden = true;

            onEdit(reservationId);

            document.getElementById("message").textContent =
                "Editing reservation ID: " + reservationId;

            reservationSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        } catch (error) {
            handleReservationError(
                error,
                document.getElementById("message"),
                "Unable to load reservation details."
            );
        }
    });
}

export async function updateReservation(reservationId, reservationData, messageElement) {
    try {
        const token = sessionStorage.getItem("adminToken");
        if (!token) throw new Error("Please login as Admin first.");

        const response = await fetch(`${API_BASE_URL}/reservations/${reservationId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(reservationData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to update reservation.");
        }

        if (messageElement) {
            messageElement.textContent = result.message || "Reservation updated successfully!";
        }

        return true;

    } catch (error) {
        handleReservationError(
            error,
            messageElement,
            "Unable to update reservation."
        );
        return false;
    }
}
