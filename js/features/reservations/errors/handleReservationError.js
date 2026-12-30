
export function handleReservationError(
    error,
    messageElement,
    defaultMessage = "Something went wrong. Please try again."
) {
    console.error("Reservation Error:", error);

    if (messageElement) {
        messageElement.textContent =
            error?.message || defaultMessage;
    }
}
