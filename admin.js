
document.addEventListener("DOMContentLoaded", () => {
    initAdminPasswordToggle();
    initRememberedAdmin();
    initAdminLoginValidation();
});

function initAdminPasswordToggle() {
    const toggleBtn = document.getElementById("toggleAdminPwBtn");
    const pwInput = document.getElementById("adminPasswordInput");

    if (!toggleBtn || !pwInput) return;

    toggleBtn.addEventListener("click", () => {
        const isPassword = pwInput.type === "password";
        pwInput.type = isPassword ? "text" : "password";
        toggleBtn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
    });
}

function initRememberedAdmin() {
    const usernameInput = document.getElementById("adminUsernameInput");
    const rememberBox = document.getElementById("adminRememberMe");

    if (!usernameInput || !rememberBox) return;

    try {
        const savedAdmin = localStorage.getItem("rentalhub_remembered_admin");
        if (savedAdmin) {
            usernameInput.value = savedAdmin;
            rememberBox.checked = true;
        }
    } catch (_err) {
        // Ignore storage restrictions
    }
}

function initAdminLoginValidation() {
    const form = document.getElementById("adminLoginForm");
    const usernameInput = document.getElementById("adminUsernameInput");
    const passwordInput = document.getElementById("adminPasswordInput");
    const rememberBox = document.getElementById("adminRememberMe");
    const usernameErr = document.getElementById("adminUsernameErr");
    const passwordErr = document.getElementById("adminPasswordErr");
    const feedbackEl = document.getElementById("adminAuthFeedback");

    if (!form || !usernameInput || !passwordInput || !feedbackEl) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        feedbackEl.hidden = true;
        feedbackEl.textContent = "";

        const userVal = usernameInput.value.trim();
        const passVal = passwordInput.value;

        const userBox = usernameInput.closest(".input-box");
        const passBox = passwordInput.closest(".input-box");

        if (userBox) userBox.classList.remove("has-error");
        if (passBox) passBox.classList.remove("has-error");
        if (usernameErr) usernameErr.textContent = "";
        if (passwordErr) passwordErr.textContent = "";

        let valid = true;

        if (!userVal) {
            valid = false;
            if (userBox) userBox.classList.add("has-error");
            if (usernameErr) usernameErr.textContent = "Please enter your admin username.";
        }

        if (!passVal || passVal.length < 4) {
            valid = false;
            if (passBox) passBox.classList.add("has-error");
            if (passwordErr) passwordErr.textContent = "Please enter your admin password.";
        }

        if (!valid) return;

        try {
            if (rememberBox && rememberBox.checked) {
                localStorage.setItem("rentalhub_remembered_admin", userVal);
            } else {
                localStorage.removeItem("rentalhub_remembered_admin");
            }
            localStorage.setItem("rentalhub_admin_user", userVal);
        } catch (_err) {
            // Ignore storage restrictions
        }

        feedbackEl.textContent = `Signed in as Admin (${userVal}). Opening Admin Portal...`;
        feedbackEl.hidden = false;

        setTimeout(() => {
            window.location.href = "admindashboard.html";
        }, 850);
    });
}
