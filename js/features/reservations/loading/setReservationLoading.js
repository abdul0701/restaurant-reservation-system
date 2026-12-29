
export function setReservationLoading(
    totalElement,
    listElement
) {
    if (totalElement) {
        totalElement.textContent = "Loading reservations...";
    }

    if (listElement) {
        listElement.textContent = "Please wait...";
    }
}
