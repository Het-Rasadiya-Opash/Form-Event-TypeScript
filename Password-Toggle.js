var challengePassword = document.getElementById("challengePassword");
var togglePassword = document.getElementById("togglePassword");
var passwordError = document.getElementById("passwordError");
togglePassword.addEventListener("click", function () {
    if (challengePassword.type === "password") {
        challengePassword.type = "text";
        togglePassword.textContent = "Hide";
    }
    else {
        challengePassword.type = "password";
        togglePassword.textContent = "Show";
    }
});
challengePassword.addEventListener("input", function (event) {
    var value = event.target.value;
    if (value.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
    }
    else {
        passwordError.textContent = "";
    }
});
