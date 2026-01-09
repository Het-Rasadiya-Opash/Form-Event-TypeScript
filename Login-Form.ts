const loginForm = document.getElementById("loginForm") as HTMLFormElement;
const loginEmail = document.getElementById("loginEmail") as HTMLInputElement;
const loginPassword = document.getElementById(
  "loginPassword"
) as HTMLInputElement;

const loginError = document.getElementById(
  "loginError"
) as HTMLParagraphElement;
const loginSuccess = document.getElementById(
  "loginSuccess"
) as HTMLParagraphElement;

loginForm.addEventListener("submit", (event: SubmitEvent) => {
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
