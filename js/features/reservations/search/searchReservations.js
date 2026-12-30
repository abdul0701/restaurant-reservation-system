export function searchReservations(reservations, searchText) {

    if (!Array.isArray(reservations)) {
        return [];
    }

    const searchValue = String(searchText ?? "")
        .toLowerCase()
        .trim();

    if (!searchValue) {
        return reservations;
    }

    return reservations.filter(reservation => {

        const customerName =
            String(reservation.customer_name ?? "").toLowerCase();

        const email =
            String(reservation.email ?? "").toLowerCase();

        return (
            customerName.includes(searchValue) ||
            email.includes(searchValue)
        );
    });
}