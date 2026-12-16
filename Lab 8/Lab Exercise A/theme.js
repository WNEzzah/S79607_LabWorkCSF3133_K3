document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("footerYear");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  const navCollapseEl = document.getElementById("resortNav");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapseEl) || new bootstrap.Collapse(navCollapseEl, { toggle: false });
        bsCollapse.hide();
      }
    });
  });

  const sections = document.querySelectorAll("header[id], section[id]");
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = "home";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.getAttribute("id") || currentId;
      }
    });

    navLinks.forEach((link) => {
      const targetId = (link.getAttribute("href") || "").replace("#", "");
      link.classList.toggle("active", targetId === currentId);
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  const roomSelect = document.getElementById("roomType");
  const bookButtons = document.querySelectorAll(".book-room-btn");

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const roomName = btn.getAttribute("data-room");
      if (roomSelect && roomName) {
        roomSelect.value = roomName;
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const offerModalEl = document.getElementById("offerModal");
  if (claimOfferBtn && offerModalEl) {
    claimOfferBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
      if (modalInstance) {
        modalInstance.hide();
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  const form = document.getElementById("bookingForm");
  const successAlert = document.getElementById("formSuccessAlert");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        if (successAlert) {
          successAlert.classList.add("d-none");
        }
        form.classList.add("was-validated");
        return;
      }

      form.classList.add("was-validated");
      if (successAlert) {
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
});