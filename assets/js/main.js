document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }

  // Smooth Scroll-Triggered Reveal Animations
  const revealItems = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // QA Talent Registration Form Handler
  const qaForm = document.getElementById("qa-register-form");
  const qaStatus = document.getElementById("qa-form-status");

  if (qaForm && qaStatus) {
    qaForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("qa-name").value.trim();
      const stack = document.getElementById("qa-stack").value;

      qaStatus.textContent = `Thank you, ${name}! Your ${stack} profile has been recorded. We will contact you when matching client projects open.`;
      qaStatus.classList.remove("hidden");
      qaForm.reset();
    });
  }
});