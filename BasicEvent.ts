const btn = document.getElementById("btn") as HTMLButtonElement;

btn.addEventListener("click", () => {
  alert("Button Clicked...");
});

const form = document.getElementById("myForm") as HTMLFormElement;
const usernameInput = document.getElementById("username") as HTMLInputElement;

form.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault(); 

  console.log("Username:", usernameInput.value);
});