import { initializeCancelReservation } from "../cancel/cancelReservation.js";
import { initializeEditReservation } from "../edit/editReservation.js";
import { initializeUpdateStatus } from "../status/updateStatus.js";
import { filterReservations } from "../filter/filterReservations.js";
import { searchReservations } from "../search/searchReservations.js";
import { renderReservations } from "./renderReservations.js";
import { setReservationLoading } from "../loading/setReservationLoading.js";
import { API_BASE_URL } from "../../../config/api.js";
import { handleReservationError } from "../errors/handleReservationError.js";


export async function loadReservations(onEdit = () => { }) {


    const totalElement = document.getElementById("totalReservations");
    const listElement = document.getElementById("reservationsList");
    const filterElement = document.getElementById("reservationFilter");
    const searchInput = document.getElementById("reservationSearch");


    if (!totalElement || !listElement || !filterElement) {
        console.error("Reservation list HTML elements are missing.");
        return;
    }
    setReservationLoading(totalElement, listElement);

    // Initialize search event listener only once
    if (searchInput && searchInput.dataset.searchHandlerInitialized !== "true") {
        searchInput.dataset.searchHandlerInitialized = "true";

        searchInput.addEventListener("input", () => {
            loadReservations(onEdit);
        });
    }

    try {
        const token = sessionStorage.getItem("adminToken");

        if (!token) {
            throw new Error("Please login to access reservations.");
        }

        const response = await fetch(`${API_BASE_URL}/reservations`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Failed to load reservations."
            );
        }

        if (
            !result ||
            !Array.isArray(result.reservations) ||
            typeof result.totalReservations !== "number"
        ) {
            throw new Error(
                "Invalid reservations data received from server."
            );
        }

        // Initialize filter event listener only once
        if (filterElement.dataset.filterHandlerInitialized !== "true") {
            filterElement.dataset.filterHandlerInitialized = "true";

            filterElement.addEventListener("change", function () {
                loadReservations(onEdit);
            });
        }
        // Get selected reservation status
        const selectedStatus = filterElement.value;


        /// First filter by reservation status
        const statusFilteredReservations = filterReservations(
            result.reservations,
            selectedStatus
        );

        // Then filter by customer name or email
        const filteredReservations = searchReservations(
            statusFilteredReservations,
            searchInput ? searchInput.value : ""
        );
        // Update total count
        totalElement.textContent =
            `Showing ${filteredReservations.length} of ${result.totalReservations} Reservations`;





        renderReservations(listElement, filteredReservations);
        //........... button click for canceling 
        initializeEditReservation(listElement, onEdit);
        initializeCancelReservation(listElement, loadReservations);

        initializeUpdateStatus(listElement, loadReservations);




    } catch (error) {
        handleReservationError(
            error,
            totalElement,
            "Unable to load reservations."
        );

        if (listElement) {
            listElement.textContent = "Please try again later.";
        }
    }
}

