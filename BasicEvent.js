var btn = document.getElementById("btn");
btn.addEventListener("click", function () {
    alert("Button Clicked...");
});
var form = document.getElementById("myForm");
var usernameInput = document.getElementById("username");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("Username:", usernameInput.value);
});
