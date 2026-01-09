const form = document.getElementById("registerForm") as HTMLFormElement;
const nameInput = document.getElementById("name") as HTMLInputElement;
const emailInput = document.getElementById("email") as HTMLInputElement;
const passwordInput = document.getElementById("password") as HTMLInputElement;

const errorMsg = document.getElementById("error") as HTMLParagraphElement;
const successMsg = document.getElementById("success") as HTMLParagraphElement;

form.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();

  errorMsg.textContent = "";
  successMsg.textContent = "";

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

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
