
import { API_BASE_URL } from "../../../config/api.js";
import { loadReservations } from "../../reservation.js";

export async function initializeAdminSession() {

    const token = sessionStorage.getItem("adminToken");

    const adminAuth = document.getElementById("adminAuth");
    const adminDashboard = document.getElementById("adminDashboard");
    const adminLoginToggle = document.getElementById("adminLoginToggle");
    const publicWebsite = document.getElementById("publicWebsite");
    const header = document.querySelector("header");

    if (!adminAuth || !adminDashboard || !publicWebsite || !header) {
        console.error("Admin authentication elements not found.");
        return;
    }

    // No token: Show public website
    if (!token) {
        adminAuth.hidden = true;
        adminDashboard.hidden = true;
        publicWebsite.hidden = false;
        header.hidden = false;

        if (adminLoginToggle) {
            adminLoginToggle.hidden = false;
        }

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
        publicWebsite.hidden = true;
        header.hidden = true;
        adminDashboard.hidden = false;

        if (adminLoginToggle) {
            adminLoginToggle.hidden = true;
        }

        await loadReservations();

    } catch (error) {

        // Invalid session: Restore public website
        sessionStorage.removeItem("adminToken");

        adminDashboard.hidden = true;
        adminAuth.hidden = true;
        publicWebsite.hidden = false;
        header.hidden = false;

        if (adminLoginToggle) {
            adminLoginToggle.hidden = false;
        }

        console.warn("Admin session verification failed:", error.message);
    }
}
