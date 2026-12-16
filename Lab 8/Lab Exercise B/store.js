document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const addButtons = document.querySelectorAll(".add-to-cart-btn");

  const toastEl = document.getElementById("cartToast");
  const toastMessageEl = document.getElementById("cartToastMessage");
  const toastInstance = toastEl ? new bootstrap.Toast(toastEl, { delay: 2200 }) : null;

  const formatRM = (amount) => `RM ${amount.toFixed(2)}`;

  const renderCart = () => {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) {
      cartBadge.textContent = String(totalCount);
    }

    if (cartTotalEl) {
      cartTotalEl.textContent = formatRM(totalAmount);
    }

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="text-secondary mb-0">Your cart is currently empty.</p>';
      return;
    }

    const listHtml = cart
      .map(
        (item) => `
          <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
            <div>
              <div class="fw-semibold">${item.name}</div>
              <small class="text-secondary">${formatRM(item.price)} × ${item.qty}</small>
            </div>
            <span class="fw-semibold">${formatRM(item.price * item.qty)}</span>
          </div>
        `
      )
      .join("");

    cartItemsContainer.innerHTML = listHtml;
  };

  addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name") || "Item";
      const price = parseFloat(btn.getAttribute("data-price") || "0");

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      if (toastMessageEl && toastInstance) {
        toastMessageEl.textContent = `Added "${name}" (${formatRM(price)}) to cart.`;
        toastInstance.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  const navLinks = document.querySelectorAll(".store-navbar .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      if (!contactForm.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      contactForm.classList.add("was-validated");
    });
  }

  renderCart();
});