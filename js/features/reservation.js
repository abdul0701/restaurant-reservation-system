
import {initializeEditReservation} from "./reservations/edit/editReservation.js";
import {loadReservations as loadReservationsFromList} from "./reservations/list/loadReservations.js";
import {initializeReservationForm} from "./reservations/form/initializeReservationForm.js";
import {handleReservationSubmit} from "./reservations/form/handleReservationSubmit.js";


let editingReservationId = null;
export async function loadReservations() {
    await loadReservationsFromList((reservationId) => {
        editingReservationId = reservationId;
    });
}

export function initializeReservation() {
    const formElements = initializeReservationForm();

if (!formElements) {
    return;
}

const {
    form,
    message,
    dateInput,
    guestsInput,
    // today
} = formElements;

    // Check whether required elements exist
    if (!form || !message || !dateInput || !guestsInput) {
        console.error("Reservation form elements not found!");
        return;
    }

        handleReservationSubmit(
        form,
        message,
        dateInput,
        guestsInput,

        () => editingReservationId,

        () => {
            editingReservationId = null;
        },

        loadReservations
    );
}

