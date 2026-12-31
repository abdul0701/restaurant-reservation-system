
import { API_BASE_URL } from "../../../config/api.js";
import { loadReservations } from "../../reservation.js";

export function initializeAdminLogin() {

    const loginForm = document.getElementById(
        "adminLoginForm"
    );

    const message = document.getElementById(
        "adminLoginMessage"
    );

    if (!loginForm || !message) {
        console.error("Admin login elements not found.");
        return;
    }

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const username = document.getElementById(
            "adminLoginUsername"
        ).value.trim();

        const password = document.getElementById(
            "adminLoginPassword"
        ).value;

        const submitButton = loginForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Logging in...";
        message.textContent = "";

        try {

            const response = await fetch(
                `${API_BASE_URL}/admin/login`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        username,
                        password
                    })
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Admin login failed."
                );
            }

            if (
                typeof result.token !== "string" ||
                !result.token
            ) {
                throw new Error("Authentication token missing.");
            }

            // Store token for the current browser tab session
            sessionStorage.setItem(
                "adminToken",
                result.token
            );

            message.textContent = "Login successful!";
            message.style.color = "green";

            // Hide Admin Login Section
            // Hide Admin Authentication
            document.getElementById("adminAuth").hidden = true;

            // Keep Public Website hidden
            document.getElementById("publicWebsite").hidden = true;

            // Keep Main Header hidden
            document.querySelector("header").hidden = true;

            // Hide Admin Login button
            const adminLoginToggle = document.getElementById("adminLoginToggle");

            if (adminLoginToggle) {
                adminLoginToggle.hidden = true;
            }

            // Show Admin Dashboard
            document.getElementById("adminDashboard").hidden = false;

            // Load reservations
            await loadReservations();

            // Dashboard display logic will be connected next.

        } catch (error) {

            message.textContent = error.message;
            message.style.color = "red";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Login";

        }

    });

}
