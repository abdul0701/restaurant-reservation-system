import { API_BASE_URL } from "../../../config/api.js";
import { loadReservations } from "../../reservation.js";

export async function initializeAdminSession() {

    const token = sessionStorage.getItem("adminToken");

    const adminAuth = document.getElementById("adminAuth");
    const adminDashboard = document.getElementById("adminDashboard");

    if (!adminAuth || !adminDashboard) {
        console.error("Admin authentication elements not found.");
        return;
    }

    // No token means admin is not logged in
    if (!token) {
        adminAuth.hidden = false;
        adminDashboard.hidden = true;
        return;
    }

    try {

        const response = await fetch(`${API_BASE_URL}/admin/me`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error("Admin session expired.");
        }

        // Valid session: Show Admin Dashboard
        adminAuth.hidden = true;
        adminDashboard.hidden = false;

        // Load reservations
        await loadReservations();

    } catch (error) {

        // Invalid session: Remove token
        sessionStorage.removeItem("adminToken");

        adminDashboard.hidden = true;
        adminAuth.hidden = false;

        console.warn("Admin session verification failed:", error.message);
    }
}