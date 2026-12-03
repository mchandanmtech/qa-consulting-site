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

  // Modern Animated Active Navigation Highlight (Desktop + Mobile)
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const desktopNav = document.querySelector("header nav");

  if (desktopNav) {
    desktopNav.classList.add("relative");

    // Create sliding glass/gradient pill + glowing bottom bar indicator
    const indicator = document.createElement("span");
    indicator.setAttribute("aria-hidden", "true");
    indicator.className =
      "pointer-events-none absolute -z-0 rounded-lg bg-gradient-to-r from-blue-50 via-indigo-50/90 to-emerald-50/80 ring-1 ring-blue-200/80 shadow-2xs transition-all duration-300 ease-out opacity-0";
    indicator.innerHTML =
      '<span class="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500"></span>';
    desktopNav.appendChild(indicator);

    const desktopLinks = Array.from(desktopNav.querySelectorAll("a"));
    let activeLink = null;

    function moveIndicatorTo(target) {
      if (!target) {
        indicator.style.opacity = "0";
        return;
      }
      indicator.style.width = `${target.offsetWidth}px`;
      indicator.style.height = `${target.offsetHeight}px`;
      indicator.style.left = `${target.offsetLeft}px`;
      indicator.style.top = `${target.offsetTop}px`;
      indicator.style.opacity = "1";
    }

    desktopLinks.forEach((link) => {
      link.classList.add("relative", "z-10", "px-3", "py-1.5", "rounded-lg", "transition-colors", "duration-200");
      const hrefPage = (link.getAttribute("href") || "").split("#")[0];
      const isActive = hrefPage === currentPage;

      if (isActive) {
        activeLink = link;
        link.classList.remove("text-slate-600");
        link.classList.add("font-semibold", "text-slate-900");
        link.setAttribute("aria-current", "page");

        // Add subtle live pulse dot next to active page label
        if (!link.querySelector(".nav-active-dot")) {
          const dot = document.createElement("span");
          dot.className =
            "nav-active-dot ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 align-middle animate-pulse";
          link.appendChild(dot);
        }
      } else {
        link.setAttribute("aria-current", "false");
      }

      // Smooth magnetic hover glide on desktop
      link.addEventListener("mouseenter", () => moveIndicatorTo(link));
    });

    desktopNav.addEventListener("mouseleave", () => moveIndicatorTo(activeLink));

    if (activeLink) {
      requestAnimationFrame(() => moveIndicatorTo(activeLink));
      window.addEventListener("resize", () => moveIndicatorTo(activeLink));
    }
  }

  // Mobile Menu Active Highlight
  const mobileNavLinks = document.querySelectorAll("#mobile-menu a");
  mobileNavLinks.forEach((link) => {
    const hrefPage = (link.getAttribute("href") || "").split("#")[0];
    const isActive = hrefPage === currentPage;

    link.classList.add("flex", "items-center", "justify-between", "rounded-lg", "px-3", "py-2", "transition");
    if (isActive) {
      link.classList.add(
        "bg-gradient-to-r",
        "from-blue-50",
        "to-emerald-50/70",
        "font-semibold",
        "text-slate-900",
        "ring-1",
        "ring-blue-200/80"
      );
      link.setAttribute("aria-current", "page");
      if (!link.querySelector(".mobile-active-badge")) {
        const badge = document.createElement("span");
        badge.className =
          "mobile-active-badge inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700";
        badge.innerHTML = '<span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>Current';
        link.appendChild(badge);
      }
    } else {
      link.setAttribute("aria-current", "false");
    }
  });

  // Subtle Sticky Header Elevation on Scroll
  const stickyHeader = document.querySelector(".sticky.top-0 header");
  if (stickyHeader) {
    window.addEventListener(
      "scroll",
      () => {
        stickyHeader.classList.toggle("shadow-md", window.scrollY > 12);
      },
      { passive: true }
    );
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
});
