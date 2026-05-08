/* Neon Chorus - interactions */
(function () {
  "use strict";

  // 1. Sticky nav scroll state
  const nav = document.querySelector(".nc-nav");
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 24) nav.classList.add("is-scrolled");
      else nav.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 2. Mobile menu toggle
  const burger = document.querySelector(".nc-burger");
  const mobileMenu = document.querySelector(".nc-mobile-menu");
  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      mobileMenu.classList.toggle("is-open");
      burger.setAttribute(
        "aria-expanded",
        mobileMenu.classList.contains("is-open") ? "true" : "false"
      );
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.remove("is-open"));
    });
  }

  // 3. Reveal-on-scroll
  const reveals = document.querySelectorAll(".nc-reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  // 4. Duplicate marquee track for seamless loop
  document.querySelectorAll(".nc-marquee__track").forEach((track) => {
    if (track.dataset.cloned) return;
    const clone = track.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.parentNode.appendChild(clone);
    track.dataset.cloned = "1";
  });

  // 5. Subtle parallax for hero grid
  const heroGrid = document.querySelector(".nc-hero__grid");
  if (heroGrid && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY * 0.15;
        heroGrid.style.transform = `translate3d(0, ${y}px, 0)`;
      },
      { passive: true }
    );
  }

  // 6. Form submit handler (demo only)
  const form = document.querySelector(".nc-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector("button[type=submit]");
      if (!btn) return;
      const original = btn.innerHTML;
      btn.innerHTML = "Sending…";
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = "Message received ✓";
        setTimeout(() => {
          btn.innerHTML = original;
          btn.disabled = false;
          form.reset();
        }, 2200);
      }, 900);
    });
  }
})();
