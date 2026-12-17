// The Golden Spoon — interactive features and form validation
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  // Mobile navigation: DOM class modification and click event handling.
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.textContent = isOpen ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.textContent = "☰";
    });
  });

  // Menu category filter: updates the visible menu cards using the DOM.
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");
  const menuFeedback = document.getElementById("menuFeedback");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      menuCards.forEach((card) => {
        const shouldShow = selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      const categoryName = selectedCategory === "all" ? "all menu items" : selectedCategory;
      menuFeedback.textContent = `Showing ${visibleCount} ${categoryName}.`;
    });
  });

  // Contact form: basic client-side validation and success feedback.
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formMessage.className = "form-message";
    if (name.length < 2) {
      showFormMessage("Please enter a name with at least 2 characters.", "error");
      return;
    }
    if (!emailPattern.test(email)) {
      showFormMessage("Please enter a valid email address.", "error");
      return;
    }
    if (message.length < 10) {
      showFormMessage("Please write a message of at least 10 characters.", "error");
      return;
    }

    showFormMessage(`Thank you, ${name}! Your message passed validation. This demo does not send data to a server.`, "success");
    contactForm.reset();
  });

  function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.classList.add(type);
  }

  // Set the current year automatically.
  document.getElementById("year").textContent = new Date().getFullYear();
});
