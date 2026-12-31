export function initializeAdminLogout() {

    const logoutButton = document.getElementById("adminLogoutButton");

    if (!logoutButton) {
        console.error("Admin logout button not found.");
        return;
    }

    logoutButton.addEventListener("click", () => {

        // Remove JWT token
        sessionStorage.removeItem("adminToken");

        // Hide Admin Dashboard
        document.getElementById("adminDashboard").hidden = true;

        // Hide Admin Authentication
        document.getElementById("adminAuth").hidden = true;

        // Show Public Website
        document.getElementById("publicWebsite").hidden = false;

        // Show Header
        document.querySelector("header").hidden = false;

        // Show Admin Login Button
        const adminLoginToggle = document.getElementById("adminLoginToggle");

        if (adminLoginToggle) {
            adminLoginToggle.hidden = false;
        }

        // Reset Login Form
        const loginForm = document.getElementById("adminLoginForm");

        if (loginForm) {
            loginForm.reset();
            loginForm.hidden = false;
        }

        // Hide Create Account Form
        const signupForm = document.getElementById("adminSignupForm");

        if (signupForm) {
            signupForm.hidden = true;
        }

        // Reset Login Tab
        document.getElementById("showAdminLogin").classList.add("active");
        document.getElementById("showAdminSignup").classList.remove("active");

    });

}