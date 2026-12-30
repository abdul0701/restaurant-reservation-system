import { API_BASE_URL } from "../../../config/api.js";
import { handleReservationError } from "../errors/handleReservationError.js";
export function initializeEditReservation(listElement, onEdit) {

    if (listElement.dataset.editHandlerInitialized === "true") {
        return;
    }

    listElement.dataset.editHandlerInitialized = "true";

    listElement.addEventListener("click", async function (event) {

        const editButton = event.target.closest(".editReservation");

        if (!editButton) return;

        const reservationId = Number(editButton.dataset.id);

        try {
            const response = await fetch(
                `${API_BASE_URL}/reservations`
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error("Unable to fetch reservations");
            }

            const reservation = result.reservations.find(
                item => item.id === reservationId
            );

            if (!reservation) {
                alert("Reservation not found!");
                return;
            }

            // Fill existing reservation details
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

            // Send selected ID to main reservation module
            onEdit(reservationId);
            // Show Cancel Edit button
            const cancelEditButton = document.getElementById(
                "cancelEditButton"
            );

            if (cancelEditButton) {
                cancelEditButton.hidden = false;
            }

            document.getElementById("message").textContent =
                "Editing reservation ID: " + reservationId;

            document.getElementById("reservation").scrollIntoView({
                behavior: "smooth"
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
//.......................


export async function updateReservation(
    reservationId,
    reservationData,
    messageElement
) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/reservations/${reservationId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(reservationData)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Unable to fetch reservations."
            );
        }
        if (messageElement) {
            messageElement.textContent =
                "Reservation updated successfully!";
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