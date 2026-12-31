
import { Header } from "./sections/header.js";
import { Home } from "./sections/home.js";
import { About } from "./sections/about.js";
import { Reservation } from "./sections/reservation.js";
import { Contact } from "./sections/contact.js";
import { Footer } from "./sections/footer.js";
import { initializeReservation } from "./features/reservation.js";
import { Admin } from "./sections/admin.js";
import { AdminAuth } from "./sections/adminAuth.js";
import { initializeAdminAuthTabs } from "./features/admin/auth/adminAuthTabs.js";
import { initializeAdminLogin } from "./features/admin/auth/adminLogin.js";
import { initializeAdminLogout } from "./features/admin/auth/adminLogout.js";
import { initializeAdminSession } from "./features/admin/auth/adminSession.js";
import { initializeAdminLoginToggle } from "./features/admin/auth/adminLoginToggle.js";

const app = document.getElementById("app");

if (!app) {

    console.error("App container not found!");

} else {

    app.innerHTML = `
    ${Header()}

    <main>
        <!-- Public Website -->
        <div id="publicWebsite">
            ${Home()}
            ${About()}
            ${Reservation()}
            ${Contact()}
            ${Footer()}
        </div>

        <!-- Admin Authentication -->
        ${AdminAuth()}

        <!-- Admin Dashboard -->
        <div id="adminDashboard" hidden>
            ${Admin()}
        </div>
    </main>
    `;

    // Initialize customer reservation form
    initializeReservation();
    // Initialize Admin Login / Create Account tabs
    initializeAdminAuthTabs();
    // Initialize Admin Login
    initializeAdminLogin();
    initializeAdminLogout();
    // Automatically Verify Admin Session on Page Load
    initializeAdminSession();
    initializeAdminLoginToggle();

}
