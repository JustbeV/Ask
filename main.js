 const noBtn = document.getElementById("noBtn");

        // Movement: NO button dodges when hovered or touched
        noBtn.addEventListener("mouseenter", moveButton);
        noBtn.addEventListener("mouseover", moveButton);
        noBtn.addEventListener("touchstart", moveButton);

        function moveButton() {
            const box = document.querySelector(".boxy");
            const maxX = box.offsetWidth - 120;
            const maxY = box.offsetHeight - 160;
           const noBtn = document.getElementById("noBtn");

// Movement: NO button dodges when hovered or touched
noBtn.addEventListener("mouseenter", moveButton);
noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("touchstart", moveButton);

function moveButton() {
    const box = document.querySelector(".boxy"); // container
    const boxRect = box.getBoundingClientRect(); // position of box relative to viewport

    const maxX = box.offsetWidth - noBtn.offsetWidth; // width limit
    const maxY = box.offsetHeight - noBtn.offsetHeight; // height limit

    // Random position inside the box
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
}

// If she somehow clicks it anyway → convert to YES
noBtn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    convertNoToYes();
});

function convertNoToYes() {
    noBtn.innerText = "YES 💖";
    noBtn.style.background = "#ff3e6c";
    noBtn.onclick = yesAnswer;

    // Stop the NO button from dodging
    noBtn.removeEventListener("mouseenter", moveButton);
    noBtn.removeEventListener("mouseover", moveButton);
    noBtn.removeEventListener("touchstart", moveButton);

    document.getElementById("output").innerHTML =
        "Hehe 😌 I fixed your answer for you… you meant YES right? 💗";
}

function yesAnswer() {
    document.getElementById("output").innerHTML =
        "YAAAY!! 🥰 I knew you'd choose YES 💞<br>Just tell me when you're free 😌";
}


            noBtn.style.left = Math.random() * maxX + "px";
            noBtn.style.top = Math.random() * maxY + "px";
        }

        // If she somehow clicks it anyway → convert to YES
        noBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();

            convertNoToYes();
        });

        function convertNoToYes() {
            noBtn.innerText = "YES 💖";
            noBtn.style.background = "#ff3e6c";
            noBtn.onclick = yesAnswer;
            noBtn.removeEventListener("mouseenter", moveButton);
            noBtn.removeEventListener("mouseover", moveButton);
            noBtn.removeEventListener("touchstart", moveButton);

            document.getElementById("output").innerHTML =
                "Hehe 😌 I fixed your answer for you… you meant YES right? 💗";
        }

        function yesAnswer() {
            document.getElementById("output").innerHTML =
                "YAAAY!! 🥰 I knew you'd choose YES 💞<br>Just tell me when you're free 😌";
        }