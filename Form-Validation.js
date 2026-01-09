var form = document.getElementById("registerForm");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var errorMsg = document.getElementById("error");
var successMsg = document.getElementById("success");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    errorMsg.textContent = "";
    successMsg.textContent = "";
    var name = nameInput.value.trim();
    var email = emailInput.value.trim();
    var password = passwordInput.value.trim();
    if (name === "" || email === "" || password === "") {
        errorMsg.textContent = "All Fields Required";
        return;
    }
    if (name === "") {
        errorMsg.textContent = "Name is required";
        return;
    }
    if (!email.includes("@")) {
        errorMsg.textContent = "Enter a valid email";
        return;
    }
    if (password.length < 6) {
        errorMsg.textContent = "Password must be at least 6 characters";
        return;
    }
    successMsg.textContent = "Registration successful!";
    form.reset();
});
