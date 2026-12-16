// =========================================================
// FutureTech Solutions - Client-Side Interactivity
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  initServiceFilter();
  preselectServiceFromQuery();
  initContactForm();
});

/**
 * Filters cards on services.html based on clicked category button.
 */
function initServiceFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceItems = document.querySelectorAll(".service-item");

  if (!filterButtons.length || !serviceItems.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => {
        btn.classList.remove("active", "btn-dark");
        btn.classList.add("btn-outline-secondary");
      });
      button.classList.remove("btn-outline-secondary");
      button.classList.add("active", "btn-dark");

      serviceItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");
        const shouldShow = selectedCategory === "all" || itemCategory === selectedCategory;
        item.classList.toggle("d-none", !shouldShow);
      });
    });
  });
}

/**
 * Pre-selects the service dropdown on contact.html if ?service=... is passed.
 */
function preselectServiceFromQuery() {
  const serviceSelect = document.getElementById("serviceTopic");
  if (!serviceSelect) return;

  const params = new URLSearchParams(window.location.search);
  const requestedService = params.get("service");
  if (!requestedService) return;

  const matchingOption = Array.from(serviceSelect.options).find(
    (opt) => opt.value.toLowerCase() === requestedService.toLowerCase()
  );
  if (matchingOption) {
    serviceSelect.value = matchingOption.value;
  }
}

/**
 * Handles Bootstrap validation and displays a friendly summary on submit.
 */
function initContactForm() {
  const form = document.getElementById("inquiryForm");
  const alertBox = document.getElementById("formAlert");
  if (!form || !alertBox) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      alertBox.classList.add("d-none");
      return;
    }

    const nameInput = document.getElementById("fullName");
    const topicSelect = document.getElementById("serviceTopic");

    const senderName = nameInput ? nameInput.value.trim() : "there";
    const chosenTopic = topicSelect ? topicSelect.value : "your inquiry";

    alertBox.textContent = `Thank you, ${senderName}! Your inquiry regarding "${chosenTopic}" has been recorded for this demo.`;
    alertBox.classList.remove("d-none");

    form.reset();
    form.classList.remove("was-validated");
  });
}