import { Header } from "./sections/header.js";
import { Home } from "./sections/home.js";
import { About } from "./sections/about.js";
import { Reservation } from "./sections/reservation.js";
import { Contact } from "./sections/contact.js";
import { Footer } from "./sections/footer.js";
import { initializeReservation, loadReservations } from "./features/reservation.js";
import { Admin } from "./sections/admin.js";

const app = document.getElementById("app");
if (!app) {
    console.error("App container not found!");
} else {

    app.innerHTML = `
    ${Header()}
    <main>
        ${Home()}
        ${About()}
        ${Reservation()}
        ${Contact()}
        ${Admin()}
    </main>
    ${Footer()}
`;
    initializeReservation();
    loadReservations();
}
