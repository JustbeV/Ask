const noBtn = document.getElementById("noBtn");
const boxy = document.querySelector(".boxy");

// Place NO button randomly on load
window.addEventListener("load", moveButton);

// Move NO button inside boxy
function moveButton() {
    const maxX = boxy.offsetWidth - noBtn.offsetWidth;
    const maxY = boxy.offsetHeight - noBtn.offsetHeight;
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
}

// Dodge NO button on hover/touch
noBtn.addEventListener("mouseenter", moveButton);
noBtn.addEventListener("touchstart", moveButton);

// If clicked → convert to YES
noBtn.addEventListener("click", function(e) {
    e.preventDefault();
    e.stopPropagation();
    convertNoToYes();
});

function convertNoToYes() {
    noBtn.innerText = "YES 💖";
    noBtn.style.background = "#ff3e6c";
    noBtn.onclick = yesAnswer;

    // Stop dodging
    noBtn.removeEventListener("mouseenter", moveButton);
    noBtn.removeEventListener("touchstart", moveButton);

    document.getElementById("output").innerHTML =
        "Hehe 😌 I fixed your answer for you… you meant YES right? 💗";
}

function yesAnswer() {
    document.getElementById("output").innerHTML =
        "YAAAY!! 🥰 I knew you'd choose YES 💞<br>Just tell me when you're free 😌";
}
