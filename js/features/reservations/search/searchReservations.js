
export function searchReservations(reservations, searchText) {

    const searchValue = searchText.toLowerCase().trim();

    if (!searchValue) {
        return reservations;
    }

    return reservations.filter(reservation => {

        const customerName =
            reservation.customer_name.toLowerCase();

        const email =
            reservation.email.toLowerCase();

        return (
            customerName.includes(searchValue) ||
            email.includes(searchValue)
        );
    });
}