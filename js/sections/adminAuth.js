
export function AdminAuth() {
    return `
        <section id="adminAuth" hidden>
            <div class="admin-auth-container">
                <h2>Restaurant Admin</h2>

                <div class="admin-auth-tabs">
                    <button type="button" id="showAdminLogin" class="active">
                        Login
                    </button>

                    <button type="button" id="showAdminSignup">
                        Create Account
                    </button>
                </div>

                <!-- Admin Login Form -->
                <form id="adminLoginForm">
                    <h3>Admin Login</h3>

                    <label for="adminLoginUsername">User ID</label>
                    <input
                        type="text"
                        id="adminLoginUsername"
                        placeholder="Enter your username"
                        required
                        maxlength="100"
                        autocomplete="username"
                    >

                    <label for="adminLoginPassword">Password</label>
                    <input
                        type="password"
                        id="adminLoginPassword"
                        placeholder="Enter your password"
                        required
                        autocomplete="current-password"
                    >

                    <button type="submit">Login</button>
                    <p id="adminLoginMessage"></p>
                </form>

                <!-- Admin Create Account Form -->
                <form id="adminSignupForm" hidden>
                    <h3>Create Admin Account</h3>

                    <label for="adminSignupUsername">User ID</label>
                    <input
                        type="text"
                        id="adminSignupUsername"
                        placeholder="Choose a username"
                        required
                        maxlength="100"
                        autocomplete="username"
                    >

                    <label for="adminSignupPassword">Password</label>
                    <input
                        type="password"
                        id="adminSignupPassword"
                        placeholder="Create a strong password"
                        required
                        minlength="12"
                        maxlength="128"
                        autocomplete="new-password"
                    >

                    <label for="adminConfirmPassword">Confirm Password</label>
                    <input
                        type="password"
                        id="adminConfirmPassword"
                        placeholder="Confirm your password"
                        required
                        minlength="12"
                        maxlength="128"
                        autocomplete="new-password"
                    >

                    <label for="adminInvitationCode">Admin Invitation Code</label>
                    <input
                        type="password"
                        id="adminInvitationCode"
                        placeholder="Enter invitation code"
                        required
                        autocomplete="off"
                    >

                    <button type="submit">Create Account</button>
                    <p id="adminSignupMessage"></p>
                </form>
            </div>
        </section>
    `;
}
