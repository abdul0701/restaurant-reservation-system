
export function initializeAdminAuthTabs() {

    const loginTab = document.getElementById("showAdminLogin");
    const signupTab = document.getElementById("showAdminSignup");

    const loginForm = document.getElementById("adminLoginForm");
    const signupForm = document.getElementById("adminSignupForm");

    if (!loginTab || !signupTab || !loginForm || !signupForm) {
        console.error("Admin authentication elements not found.");
        return;
    }

    // Default: Show Login form
    loginForm.hidden = false;
    signupForm.hidden = true;

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    // Login tab
    loginTab.addEventListener("click", () => {

        loginForm.hidden = false;
        signupForm.hidden = true;

        loginTab.classList.add("active");
        signupTab.classList.remove("active");

    });

    // Create Account tab
    signupTab.addEventListener("click", () => {

        loginForm.hidden = true;
        signupForm.hidden = false;

        signupTab.classList.add("active");
        loginTab.classList.remove("active");

    });
}
