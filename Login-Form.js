var loginForm = document.getElementById("loginForm");
var loginEmail = document.getElementById("loginEmail");
var loginPassword = document.getElementById("loginPassword");
var loginError = document.getElementById("loginError");
var loginSuccess = document.getElementById("loginSuccess");
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    loginError.textContent = "";
    loginSuccess.textContent = "";
    if (!loginEmail.value.includes("@")) {
        loginError.textContent = "Invalid email address";
        return;
    }
    if (loginPassword.value.trim() === "") {
        loginError.textContent = "Password cannot be empty";
        return;
    }
    loginSuccess.textContent = "Login successful!";
    loginForm.reset();
});
