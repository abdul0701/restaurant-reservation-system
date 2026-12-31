export function Header() {
    return `
        <header>
            <h1>Restaurant Reservation System</h1>

            <nav>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#reservation">Reservation</a>
                <a href="#contact">Contact</a>
            </nav>

            <button
                type="button"
                id="adminLoginToggle"
            >
                Admin Login
            </button>
        </header>
    `;
}