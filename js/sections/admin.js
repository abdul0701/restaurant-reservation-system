
export function Admin() {
    return `
        <section id="admin">

            <div class="admin-header">

                <h2>Admin Panel</h2>

                <button
                    type="button"
                    id="adminLogoutButton"
                >
                    Logout
                </button>

            </div>

            <div id="adminEditReservationContainer" hidden></div>

            <h3>All Reservations</h3>

            <p id="totalReservations">
                Total Reservations: Loading...
            </p>

            <label for="reservationSearch">
                Search Reservation:
            </label>

            <input
                type="text"
                id="reservationSearch"
                placeholder="Search by customer name or email..."
            >

            <label for="reservationFilter">
                Filter Reservations:
            </label>

            <select id="reservationFilter">
                <option value="all">All Reservations</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
            </select>

            <div id="reservationsList">
                Loading reservations...
            </div>

        </section>
    `;
}
