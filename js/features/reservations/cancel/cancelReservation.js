import {API_BASE_URL} from "../../../config/api.js";
export function initializeCancelReservation(listElement, refreshReservations) {

    if (listElement.dataset.cancelHandlerInitialized === "true") {
        return;
    }

    listElement.dataset.cancelHandlerInitialized = "true";

    listElement.addEventListener("click", async function (event) {

        const button = event.target.closest(".cancelReservation");

        if (!button) return;

        const reservationId = button.dataset.id;

        const confirmCancel = confirm(
            "Are you sure you want to cancel this reservation?"
        );

        if (!confirmCancel) return;

        try {
            const response = await fetch(
                `${API_BASE_URL}/reservations/${reservationId}/cancel`,
                {
                    method: "PATCH"
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            alert("Reservation cancelled successfully!");

            // Refresh reservation list
            await refreshReservations();

        } catch (error) {
            console.error("Cancellation error:", error);
            alert("Unable to cancel reservation.");
        }
    });
}
