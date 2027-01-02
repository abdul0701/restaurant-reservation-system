import { resetReservationForm } from "./reservations/reset/resetReservationForm.js";
import { restoreReservationSection } from "./reservations/edit/editReservation.js";
import { loadReservations as loadReservationsFromList } from "./reservations/list/loadReservations.js";
import { initializeReservationForm } from "./reservations/form/initializeReservationForm.js";
import { handleReservationSubmit } from "./reservations/form/handleReservationSubmit.js";

let editingReservationId = null;

export async function loadReservations() {
    await loadReservationsFromList((reservationId) => {
        editingReservationId = reservationId;
    });
}

export function initializeReservation() {
    console.count("initializeReservation called");

    const formElements = initializeReservationForm();
    if (!formElements) return;

    const {
        form,
        message,
        dateInput,
        guestsInput
    } = formElements;

    const submitButton = form.querySelector('button[type="submit"]');
    const cancelEditButton = form.querySelector("#cancelEditButton");
    const closeEditButton = document.getElementById("closeAdminEditReservation");

    if (!form || !message || !dateInput || !guestsInput) {
        console.error("Reservation form elements not found!");
        return;
    }

    // Handle Create and Edit submission
    handleReservationSubmit(
        form,
        message,
        dateInput,
        guestsInput,
        () => editingReservationId,
        () => {
            editingReservationId = null;
        },
        loadReservations,
        submitButton,

        () => {
            restoreReservationSection();
        }
    );

    // Handle existing Cancel Edit button
    if (
        cancelEditButton &&
        cancelEditButton.dataset.handlerInitialized !== "true"
    ) {
        cancelEditButton.dataset.handlerInitialized = "true";

        cancelEditButton.addEventListener("click", function () {
            editingReservationId = null;
            resetReservationForm(form, message);
            cancelEditButton.hidden = true;

            if (submitButton) {
                submitButton.textContent = "Book Now";
                submitButton.disabled = false;
            }

            message.textContent = "Editing cancelled.";
        });
    }

    // Handle Admin Edit Booking Close button
    if (
        closeEditButton &&
        closeEditButton.dataset.handlerInitialized !== "true"
    ) {
        closeEditButton.dataset.handlerInitialized = "true";

        closeEditButton.addEventListener("click", function () {
            editingReservationId = null;

            resetReservationForm(form, message);

            if (submitButton) {
                submitButton.textContent = "Book Now";
                submitButton.disabled = false;
            }

            restoreReservationSection();
            message.textContent = "";
        });
    }
}
