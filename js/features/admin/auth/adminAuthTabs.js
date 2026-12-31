
export function initializeAdminAuthTabs() {

    const loginTab = document.getElementById(
        "showAdminLogin"
    );

    const signupTab = document.getElementById(
        "showAdminSignup"
    );

    const loginForm = document.getElementById(
        "adminLoginForm"
    );

    const signupForm = document.getElementById(
        "adminSignupForm"
    );

    // Check required elements
    if (
        !loginTab ||
        !signupTab ||
        !loginForm ||
        !signupForm
    ) {
        console.error(
            "Admin authentication elements not found."
        );
        return;
    }

    // Show Login Form
    loginTab.addEventListener("click", () => {

        loginForm.hidden = false;
        signupForm.hidden = true;

        loginTab.classList.add("active");
        signupTab.classList.remove("active");

    });

    // Show Create Account Form
    signupTab.addEventListener("click", () => {

        loginForm.hidden = true;
        signupForm.hidden = false;

        signupTab.classList.add("active");
        loginTab.classList.remove("active");

    });

}
