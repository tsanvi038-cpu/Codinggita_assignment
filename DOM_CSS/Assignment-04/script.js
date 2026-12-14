
let input = document.getElementById("myInput");
let count = document.getElementById("count");

input.addEventListener("input", function() {
    count.innerHTML = input.value.length;

    if (input.value.length > 40) {
        count.style.color = "red";
    }
    else {
        count.style.color = "black";
    }
});
