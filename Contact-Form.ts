const contactForm = document.getElementById("contactForm") as HTMLFormElement;
const contactName = document.getElementById("contactName") as HTMLInputElement;
const contactMessage = document.getElementById("contactMessage") as HTMLTextAreaElement;

const contactError = document.getElementById("contactError") as HTMLParagraphElement;
const contactSuccess = document.getElementById("contactSuccess") as HTMLParagraphElement;

contactForm.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();

  contactError.textContent = "";
  contactSuccess.textContent = "";

  if (contactName.value.trim() === "") {
    contactError.textContent = "Name is required";
    return;
  }

  if (contactMessage.value.trim().length < 10) {
    contactError.textContent = "Message must be at least 10 characters";
    return;
  }

  contactSuccess.textContent = "Message sent successfully!";
  contactForm.reset();
});
