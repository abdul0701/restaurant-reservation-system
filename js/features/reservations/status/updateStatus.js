import { API_BASE_URL } from "../../../config/api.js";
import { handleReservationError } from "../errors/handleReservationError.js";
export function initializeUpdateStatus(listElement, refreshReservations) {

    if (listElement.dataset.statusHandlerInitialized === "true") {
        return;
    }

    listElement.dataset.statusHandlerInitialized = "true";

    listElement.addEventListener("click", async function (event) {

        const completeButton = event.target.closest(
            ".completeReservation"
        );

        if (!completeButton) return;

        const reservationId = completeButton.dataset.id;
        // Prevent duplicate status updates
        if (completeButton.disabled) { return; }

        const confirmComplete = confirm(
            "Mark this reservation as completed?"
        );

        if (!confirmComplete) return;
        // Prevent duplicate status updates
        if (completeButton.disabled) {
            return;
        }

        completeButton.disabled = true;
        completeButton.textContent = "Updating...";

        try {
            const response = await fetch(
                `${API_BASE_URL}/reservations/${reservationId}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: "completed"
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to update reservation status."
                );
            }

            if (!result || typeof result !== "object") {
                throw new Error("Invalid server response.");
            }

            alert("Reservation marked as completed!");

            await refreshReservations();

        } catch (error) {
            handleReservationError(error, null);
            alert("Unable to update reservation status.");
        }
        finally {
            completeButton.disabled = false;
            completeButton.textContent = "Mark Completed";
        }
    });
}
