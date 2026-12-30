// Validate reservation ID
export function isValidReservationId(id) {
    return Number.isInteger(Number(id)) && Number(id) >= 1;
}