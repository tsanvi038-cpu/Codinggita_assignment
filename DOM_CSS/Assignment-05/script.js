let form = document.getElementById("myForm");
let nameInput = document.getElementById("name");
let message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    message.innerHTML = "Thank you, " + nameInput.value + "!";
    nameInput.value = "";
});