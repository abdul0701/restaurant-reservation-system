import {validateReservation} from "../validation/validateReservation.js";

import {createReservation} from "../create/createReservation.js";

import {updateReservation} from "../edit/editReservation.js";

import {resetReservationForm} from "../reset/resetReservationForm.js";
import {handleReservationError} from "../errors/handleReservationError.js";

export function handleReservationSubmit(
    form,
    message,
    dateInput,
    guestsInput,
    getEditingId,
    clearEditingId,
    refreshReservations
) {

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        const reservationData = {
            customer_name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            reservation_date: dateInput.value,
            reservation_time: document.getElementById("time").value,
            guests: Number(guestsInput.value)
        };

        const validationError = validateReservation(
            reservationData
        );

        if (validationError) {
            message.textContent = validationError;
            return;
        }

        message.textContent = "Submitting your reservation...";

        try {
            const editingId = getEditingId();

            let success;

            if (editingId) {
                success = await updateReservation(
                    editingId,
                    reservationData,
                    message
                );
            } else {
                success = await createReservation(
                    reservationData,
                    message
                );
            }

            if (!success) return;

            clearEditingId();

            resetReservationForm(form, message);

            await refreshReservations();

        } catch (error) {
    handleReservationError(
        error,
        message,
        "Unable to complete booking."
    );
}
    });
}