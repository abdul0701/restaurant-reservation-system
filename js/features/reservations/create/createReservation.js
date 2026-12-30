import { API_BASE_URL } from "../../../config/api.js";
import { handleReservationError } from "../errors/handleReservationError.js";
export async function createReservation(
    reservationData,
    messageElement
) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/reservations`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(reservationData)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Unable to create reservation."
            );
        }

        if (
            !result ||
            typeof result !== "object" ||
            Array.isArray(result)
        ) {
            throw new Error("Invalid server response.");
        }

        if (messageElement) {
            messageElement.textContent =
                "Reservation created successfully!";
        }

        return true;

    } catch (error) {
        handleReservationError(
            error,
            messageElement,
            "Unable to create reservation."
        );

        return false;
    }
}