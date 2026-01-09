var contactForm = document.getElementById("contactForm");
var contactName = document.getElementById("contactName");
var contactMessage = document.getElementById("contactMessage");
var contactError = document.getElementById("contactError");
var contactSuccess = document.getElementById("contactSuccess");
contactForm.addEventListener("submit", function (event) {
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
