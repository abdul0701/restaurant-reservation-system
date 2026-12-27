
import { Header } from "./sections/header.js";
import { Home } from "./sections/home.js";
import { About } from "./sections/about.js";
import { Reservation } from "./sections/reservation.js";
import { Contact } from "./sections/contact.js";
import { Footer } from "./sections/footer.js";
import { initializeReservation } from "./features/reservation.js";

const app = document.getElementById("app");

app.innerHTML = `
    ${Header()}
    <main>
        ${Home()}
        ${About()}
        ${Reservation()}
        ${Contact()}
    </main>
    ${Footer()}
`;
initializeReservation();
