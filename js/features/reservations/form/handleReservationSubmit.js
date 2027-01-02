
import { validateReservation } from "../validation/validateReservation.js";
import { createReservation } from "../create/createReservation.js";
import { updateReservation } from "../edit/editReservation.js";
import { resetReservationForm } from "../reset/resetReservationForm.js";
import { handleReservationError } from "../errors/handleReservationError.js";

export function handleReservationSubmit(
    form,
    message,
    dateInput,
    guestsInput,
    getEditingId,
    clearEditingId,
    refreshReservations,
    submitButton,
    onEditFinished = () => {}
) {
    if (!form || !message || !dateInput || !guestsInput) {
        console.error("Required reservation form elements are missing.");
        return;
    }

    if (
        typeof getEditingId !== "function" ||
        typeof clearEditingId !== "function" ||
        typeof refreshReservations !== "function" ||
        typeof onEditFinished !== "function"
    ) {
        console.error("Reservation form callbacks are invalid.");
        return;
    }

    if (form.dataset.submitHandlerInitialized === "true") return;
    form.dataset.submitHandlerInitialized = "true";

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (form.dataset.submitting === "true") return;

        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const timeInput = document.getElementById("time");

        if (!nameInput || !emailInput || !timeInput) {
            message.textContent = "Required input fields are missing.";
            return;
        }

        const reservationData = {
            customer_name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            reservation_date: dateInput.value,
            reservation_time: timeInput.value,
            guests: Number(guestsInput.value)
        };

        const validationError = validateReservation(reservationData);

        if (validationError) {
            message.textContent = validationError;
            return;
        }

        form.dataset.submitting = "true";

        const editingId = getEditingId();
        const isEditing = Boolean(editingId);

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = isEditing ? "Updating..." : "Booking...";
        }

        message.textContent = isEditing
            ? "Updating reservation..."
            : "Submitting your reservation...";

        try {
            let success;

            if (isEditing) {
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

            if (isEditing) {
                onEditFinished();
            }

        } catch (error) {
            handleReservationError(
                error,
                message,
                "Unable to complete booking."
            );
        } finally {
            form.dataset.submitting = "false";

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Book Now";
            }
        }
    });
}
