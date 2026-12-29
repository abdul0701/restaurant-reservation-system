export function filterReservations(reservations, selectedStatus) {

    if (selectedStatus === "all") {
        return reservations;
    }

    return reservations.filter(reservation => {
        return reservation.status === selectedStatus;
    });
}