import {API_BASE_URL} from "../../../config/api.js";
import {handleReservationError} from "../errors/handleReservationError.js";
export function initializeCancelReservation(listElement, refreshReservations) {

    if (listElement.dataset.cancelHandlerInitialized === "true") {
        return;
    }

    listElement.dataset.cancelHandlerInitialized = "true";

    listElement.addEventListener("click", async function (event) {

        const button = event.target.closest(".cancelReservation");

        if (!button) return;

        const reservationId = button.dataset.id;

        // Prevent duplicate cancellation
if (button.disabled) {
    return;
}

const confirmCancel = confirm(
    "Are you sure you want to cancel this reservation?"
);

if (!confirmCancel) return;

button.disabled = true;
button.textContent = "Cancelling...";

        try {
            const response = await fetch(
                `${API_BASE_URL}/reservations/${reservationId}/cancel`,
                {
                    method: "PATCH"
                }
            );

            const result = await response.json();

if (!response.ok) {
    throw new Error(
        result.message || "Unable to cancel reservation."
    );
}

if (!result || typeof result !== "object") {
    throw new Error("Invalid server response.");
}

            alert("Reservation cancelled successfully!");

            // Refresh reservation list
            await refreshReservations();

        } catch (error) {
    handleReservationError(error, null);
    alert("Unable to cancel reservation.");
}
finally {
    button.disabled = false;
    button.textContent = "Cancel Booking";
}
    });
}
