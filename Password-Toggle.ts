const challengePassword = document.getElementById(
  "challengePassword"
) as HTMLInputElement;
const togglePassword = document.getElementById(
  "togglePassword"
) as HTMLButtonElement;
const passwordError = document.getElementById(
  "passwordError"
) as HTMLParagraphElement;

togglePassword.addEventListener("click", () => {
  if (challengePassword.type === "password") {
    challengePassword.type = "text";
    togglePassword.textContent = "Hide";
  } else {
    challengePassword.type = "password";
    togglePassword.textContent = "Show";
  }
});

challengePassword.addEventListener("input", (event: Event) => {
  const value = (event.target as HTMLInputElement).value;

  if (value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
  } else {
    passwordError.textContent = "";
  }
});
