export function initializeAdminLoginToggle() {
    const toggleButton = document.getElementById("adminLoginToggle");
    const adminAuth = document.getElementById("adminAuth");
    const publicWebsite = document.getElementById("publicWebsite");
    const header = document.querySelector("header");

    if (!toggleButton || !adminAuth || !publicWebsite || !header) {
        console.error("Admin login screen elements not found.");
        return;
    }

    toggleButton.addEventListener("click", () => {

        // Hide public website
        publicWebsite.hidden = true;

        // Hide complete header
        header.hidden = true;

        // Show Admin Authentication
        adminAuth.hidden = false;

    });
}