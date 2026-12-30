import { resetReservationForm } from "./reservations/reset/resetReservationForm.js";

import { initializeEditReservation } from "./reservations/edit/editReservation.js";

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

    const formElements = initializeReservationForm();

    if (!formElements) {
        return;
    }

    const {
        form,
        message,
        dateInput,
        guestsInput
    } = formElements;

    // Select buttons
    const submitButton = form.querySelector(
        'button[type="submit"]'
    );

    const cancelEditButton = form.querySelector(
        "#cancelEditButton"
    );

    // Check required elements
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
        submitButton
    );

    // Handle Cancel Edit button
    if (
        cancelEditButton &&
        cancelEditButton.dataset.handlerInitialized !== "true"
    ) {
        cancelEditButton.dataset.handlerInitialized = "true";

        cancelEditButton.addEventListener("click", function () {

            // Clear editing ID
            editingReservationId = null;

            // Reset form
            resetReservationForm(form, message);

            // Hide Cancel Edit button
            cancelEditButton.hidden = true;


            // Restore submit button
            if (submitButton) {
                submitButton.textContent = "Book Now";
                submitButton.disabled = false;
            }
            message.textContent = "Editing cancelled.";
        });
    }
}