import {API_BASE_URL} from "../../../config/api.js";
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

        const confirmComplete = confirm(
            "Mark this reservation as completed?"
        );

        if (!confirmComplete) return;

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
                throw new Error(result.message);
            }

            alert("Reservation marked as completed!");

            await refreshReservations();

        } catch (error) {
            console.error("Status update error:", error);
            alert("Unable to update reservation status.");
        }
    });
}
