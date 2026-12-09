// Initialize all interactive components once the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initSideNavigation();
  initSlideshow();
  initProgressBars();
  initCollapsibleSections();
  initAuthForm();
});

/* 3. Side Navigation: Mobile menu toggle and active section highlighting */
function initSideNavigation() {
  const sideNav = document.getElementById("sideNav");
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  if (menuToggleBtn && sideNav) {
    menuToggleBtn.addEventListener("click", () => {
      sideNav.classList.toggle("open");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 900) {
          sideNav.classList.remove("open");
        }
      });
    });
  }

  window.addEventListener("scroll", () => {
    let currentId = "hero";
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", matches);
    });
  });
}

/* 4. Automatic Slideshow: Auto-rotates every 4 seconds with manual controls */
function initSlideshow() {
  const slides = document.querySelectorAll(".slide");
  const dotsContainer = document.getElementById("slideDots");
  const prevBtn = document.getElementById("prevSlideBtn");
  const nextBtn = document.getElementById("nextSlideBtn");
  const toggleAutoplayBtn = document.getElementById("toggleAutoplayBtn");

  if (!slides.length || !dotsContainer) return;

  let currentIndex = 0;
  let isAutoplaying = true;
  let slideTimer = null;

  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dot.addEventListener("click", () => {
      showSlide(idx);
      restartTimer();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".dot");

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  function startTimer() {
    stopTimer();
    if (isAutoplaying) {
      slideTimer = setInterval(() => {
        showSlide(currentIndex + 1);
      }, 4000);
    }
  }

  function stopTimer() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  function restartTimer() {
    if (isAutoplaying) {
      startTimer();
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(currentIndex - 1);
      restartTimer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(currentIndex + 1);
      restartTimer();
    });
  }

  if (toggleAutoplayBtn) {
    toggleAutoplayBtn.addEventListener("click", () => {
      isAutoplaying = !isAutoplaying;
      toggleAutoplayBtn.textContent = isAutoplaying ? "Pause Autoplay" : "Resume Autoplay";
      if (isAutoplaying) {
        startTimer();
      } else {
        stopTimer();
      }
    });
  }

  showSlide(0);
  startTimer();
}

/* 6. Progress Bar: Smoothly animates habit progress bars */
function initProgressBars() {
  const items = document.querySelectorAll(".progress-item");
  const replayBtn = document.getElementById("replayProgressBtn");

  function animateBars() {
    items.forEach((item) => {
      const target = Number(item.getAttribute("data-target")) || 0;
      const fill = item.querySelector(".progress-fill");
      const label = item.querySelector(".progress-value");

      if (!fill || !label) return;

      fill.style.transition = "none";
      fill.style.width = "0%";
      label.textContent = "0%";

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          fill.style.transition = "width 1.1s cubic-bezier(0.22, 1, 0.36, 1)";
          fill.style.width = `${target}%`;
          label.textContent = `${target}%`;
        });
      });
    });
  }

  animateBars();

  if (replayBtn) {
    replayBtn.addEventListener("click", animateBars);
  }
}

/* 7. Collapsible Section: Expands and collapses FAQ panels smoothly */
function initCollapsibleSections() {
  const triggers = document.querySelectorAll(".accordion-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const panel = item ? item.querySelector(".accordion-panel") : null;
      if (!item || !panel) return;

      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : "0px";
    });
  });
}

/* 2. Form on Image: Switches between Sign In and Create Journal modes */
function initAuthForm() {
  const tabs = document.querySelectorAll(".auth-tab");
  const title = document.getElementById("authTitle");
  const subtitle = document.getElementById("authSubtitle");
  const nameGroup = document.getElementById("nameGroup");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");
  const submitBtn = document.getElementById("authSubmitBtn");
  const form = document.getElementById("authForm");
  const feedback = document.getElementById("formFeedback");

  if (!form || !feedback) return;

  let mode = "login";

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      mode = tab.getAttribute("data-mode") || "login";
      tabs.forEach((t) => t.classList.toggle("active", t === tab));

      const isSignup = mode === "signup";
      if (nameGroup) nameGroup.classList.toggle("hidden", !isSignup);
      if (title) title.textContent = isSignup ? "Start Your Barakah Journal" : "Barakah Journal Sign In";
      if (subtitle) {
        subtitle.textContent = isSignup
          ? "Create a personal space to track your daily prayers, Quran, and gratitude."
          : "Sign in to continue tracking your daily habits and reflections.";
      }
      if (submitBtn) submitBtn.textContent = isSignup ? "Create Journal" : "Sign In";

      feedback.textContent = "";
      feedback.className = "form-feedback";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const passVal = passwordInput ? passwordInput.value : "";

    if (mode === "signup" && nameVal.length < 2) {
      showFeedback("Please enter your name.", "error");
      return;
    }

    if (!emailVal || !emailVal.includes("@")) {
      showFeedback("Please enter a valid email address.", "error");
      return;
    }

    if (passVal.length < 6) {
      showFeedback("Password must be at least 6 characters.", "error");
      return;
    }

    showFeedback(
      mode === "signup"
        ? `Assalamu'alaikum ${nameVal || emailVal}, your Barakah Journal is ready!`
        : `Assalamu'alaikum, signed in as ${emailVal}.`,
      "success"
    );
    form.reset();
  });

  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `form-feedback ${type}`;
  }
}