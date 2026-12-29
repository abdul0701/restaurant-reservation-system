import {API_BASE_URL} from "../../../config/api.js";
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
                result.message || "Unable to create reservation"
            );
        }

        messageElement.textContent =
            "Reservation created successfully!";

        return true;

    } catch (error) {
        console.error("Create reservation error:", error);

        messageElement.textContent =
            error.message || "Unable to create reservation.";

        return false;
    }
}