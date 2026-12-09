// Automatic slideshow every 3 seconds
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer progress bar, percentage text, full message, and reset button
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const statusMsg = document.getElementById("status-msg");

function updateProgressUI() {
    bar.style.width = progress + "%";
    progressText.textContent = progress + "%";

    if (progress >= 100) {
        progress = 100;
        bar.style.width = "100%";
        progressText.textContent = "100%";
        statusMsg.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        statusMsg.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgressUI();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgressUI();
});

// Independent collapsible FAQ sections
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (!panel || !panel.classList.contains("content")) return;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});