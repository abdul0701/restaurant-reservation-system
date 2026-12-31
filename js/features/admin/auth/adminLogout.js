
export function initializeAdminLogout() {

    const logoutButton = document.getElementById(
        "adminLogoutButton"
    );

    if (!logoutButton) {
        console.error("Admin logout button not found.");
        return;
    }

    logoutButton.addEventListener("click", () => {

        // Remove JWT token
        sessionStorage.removeItem("adminToken");

        // Hide Admin Dashboard
        document.getElementById("adminDashboard").hidden = true;

        // Show Admin Login
        document.getElementById("adminAuth").hidden = false;

        // Reset login form
        const loginForm = document.getElementById("adminLoginForm");

        if (loginForm) {
            loginForm.reset();
        }

        // Show Login tab
        document.getElementById("adminLoginForm").hidden = false;
        document.getElementById("adminSignupForm").hidden = true;

        document.getElementById("showAdminLogin").classList.add("active");
        document.getElementById("showAdminSignup").classList.remove("active");

    });

}
