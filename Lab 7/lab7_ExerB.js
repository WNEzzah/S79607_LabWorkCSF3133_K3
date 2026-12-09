// Contact button interaction on the coach profile card
const contactBtn = document.getElementById("contact-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
    contactInfo.textContent = "Coach Jeonghan: kampusfit.coach@umt.edu.my | +60 19-395 1239";
});

// Track 4 required fields (25% each = 100% total)
const form = document.getElementById("membership-form");
const trackedFields = [
    document.getElementById("full-name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const progressBar = document.getElementById("form-progress-bar");
const progressPercent = document.getElementById("progress-percent");
const readyMsg = document.getElementById("ready-msg");
const submitFeedback = document.getElementById("submit-feedback");

function updateCompletionProgress() {
    let filledCount = 0;

    trackedFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressPercent.textContent = percentage + "%";

    if (percentage === 100) {
        readyMsg.textContent = "Ready to submit!";
    } else {
        readyMsg.textContent = "";
    }
}

// Listen to typing and selection changes so filling or clearing updates immediately
trackedFields.forEach(function (field) {
    field.addEventListener("input", updateCompletionProgress);
    field.addEventListener("change", updateCompletionProgress);
});

// Handle form submission
form.addEventListener("submit", function (event) {
    event.preventDefault();
    updateCompletionProgress();
    submitFeedback.textContent = "Thanks for signing up with KampusFit!";
});