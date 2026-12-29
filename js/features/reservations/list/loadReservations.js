import {initializeCancelReservation} from "../cancel/cancelReservation.js";
import {initializeEditReservation} from "../edit/editReservation.js";
import {initializeUpdateStatus} from "../status/updateStatus.js";
import {filterReservations} from "../filter/filterReservations.js";
import {searchReservations} from "../search/searchReservations.js";
import {renderReservations} from "./renderReservations.js";
import {setReservationLoading} from "../loading/setReservationLoading.js";
import {API_BASE_URL} from "../../../config/api.js";


export async function loadReservations(onEdit = () => {}) {
    

    const totalElement = document.getElementById("totalReservations");
    const listElement = document.getElementById("reservationsList");
    const filterElement = document.getElementById("reservationFilter");
    const searchInput = document.getElementById("reservationSearch");
    setReservationLoading(totalElement, listElement);

    if (
    searchInput &&
    searchInput.dataset.searchHandlerInitialized !== "true"
) {
    searchInput.dataset.searchHandlerInitialized = "true";

    searchInput.addEventListener("input", function () {
        loadReservations(onEdit);
    });
}

    try {
            const response = await fetch(
         `${API_BASE_URL}/reservations`);
    
            const result = await response.json();
    
            if (!response.ok) {
                throw new Error("Failed to load reservations");
            }
    
            // Reload reservations when filter changes
    filterElement.onchange = function () {
    loadReservations(onEdit);
};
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
            console.error("Admin panel error:", error);
    
            totalElement.textContent = "Unable to load reservations.";
            listElement.textContent = "Please try again later.";
        }
    }

    