export function filterReservations(reservations, selectedStatus) {

    if (!Array.isArray(reservations)) {
        return [];
    }

    if (selectedStatus === "all") {
        return reservations;
    }

    return reservations.filter(reservation => {
        return reservation.status === selectedStatus;
    });
}