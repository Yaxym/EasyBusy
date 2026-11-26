(() => {
  "use strict";

  function setupParallax() {
    const preference = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const headers = Array.from(document.querySelectorAll('[data-component="parallax"]'))
      .filter((header) => getComputedStyle(header).backgroundImage !== "none");

    if (headers.length === 0) return;

    function update() {
      for (const header of headers) {
        const offset = header.getBoundingClientRect().top;
        header.style.backgroundPositionY = preference.matches ? `${-offset * 0.35}px` : "";
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    preference.addEventListener("change", update);
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupParallax, { once: true });
  } else {
    setupParallax();
  }
})();