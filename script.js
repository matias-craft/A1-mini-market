/* ============================================================
  A1 MINI MARKET — script.js
  Features:
    1. Dark / light mode  (persisted, respects OS preference)
    2. Scroll-reveal      (IntersectionObserver on .reveal)
    3. Hero entrance      (triggers .is-visible on .hero-content)
    4. Nav scroll shadow  (adds .is-scrolled to nav)
    5. Active nav link    (highlights current page)
    6. Button ripple      (click feedback on theme toggle)
    7. Smooth page transitions (fade-out on link click)
   ============================================================ */

(() => {
  "use strict";

  /* ── 1. DARK / LIGHT MODE ──────────────────────────────── */
  const STORAGE_KEY = "a1-theme";
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");

  /**
   * Apply a theme: 'dark' | 'light'
   * Updates the data-theme attribute, button label, and localStorage.
   */
  function applyTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEY, theme);

    if (toggle) {
      const isDark = theme === "dark";
      toggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
      toggle.setAttribute("aria-pressed", String(isDark));
    }
  }

  /** Pick the saved preference → OS preference → light as default */
  function getInitialTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  // Apply immediately (before paint) to avoid flash
  applyTheme(getInitialTheme());

  // Watch OS preference changes
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      // Only follow OS if the user hasn't manually set a preference
      if (!localStorage.getItem(STORAGE_KEY)) {
        applyTheme(e.matches ? "dark" : "light");
      }
    });

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      createRipple(toggle);
    });
  }

  /* ── 2. RIPPLE EFFECT ──────────────────────────────────── */
  function createRipple(btn) {
    const circle = document.createElement("span");
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const rect = btn.getBoundingClientRect();

    Object.assign(circle.style, {
      width: `${diameter}px`,
      height: `${diameter}px`,
      left: `${rect.width / 2 - diameter / 2}px`,
      top: `${rect.height / 2 - diameter / 2}px`,
      position: "absolute",
      borderRadius: "50%",
      background: "rgba(255,255,255,.35)",
      transform: "scale(0)",
      animation: "ripple .5s linear",
      pointerEvents: "none",
    });

    // Ensure button can contain the ripple
    const prev = btn.style.position;
    btn.style.position = "relative";
    btn.style.overflow = "hidden";

    btn.appendChild(circle);
    setTimeout(() => {
      circle.remove();
      btn.style.position = prev;
    }, 500);
  }

  // Inject ripple keyframe once
  if (!document.getElementById("a1-ripple-style")) {
    const style = document.createElement("style");
    style.id = "a1-ripple-style";
    style.textContent = `
      @keyframes ripple {
        to { transform: scale(2.5); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ── 3. SCROLL-REVEAL ──────────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target); // fire once
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  // Observe all .reveal elements
  document
    .querySelectorAll(".reveal")
    .forEach((el) => revealObserver.observe(el));

  // Also observe cards in the dept-grid (they don't need the class in HTML)
  document.querySelectorAll(".dept-card").forEach((el) => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });

  // Section headers
  document.querySelectorAll(".section-header").forEach((el) => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });

  /* ── 4. HERO ENTRANCE ──────────────────────────────────── */
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    // Small delay so the page paint settles first
    requestAnimationFrame(() => {
      setTimeout(() => heroContent.classList.add("is-visible"), 80);
    });
  }

  /* ── 5. NAV SCROLL SHADOW ──────────────────────────────── */
  const nav = document.querySelector(".main-nav");

  if (nav) {
    const navStyle = document.createElement("style");
    navStyle.textContent = `
      .main-nav.is-scrolled {
        box-shadow: 0 2px 20px rgba(0,0,0,.12);
      }
    `;
    document.head.appendChild(navStyle);

    const onScroll = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 10);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run on load
  }

  /* ── 6. ACTIVE NAV LINK ────────────────────────────────── */
  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach((link) => {
    const linkPath = link.getAttribute("href");
    if (
      linkPath === currentPath ||
      (currentPath === "" && linkPath === "index.html")
    ) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  /* ── 7. SMOOTH PAGE TRANSITIONS ───────────────────────── */
  // Inject transition styles
  const transStyle = document.createElement("style");
  transStyle.textContent = `
    body.page-exit {
      opacity: 0;
      transform: translateY(-6px);
      transition: opacity .22s ease, transform .22s ease !important;
    }
    body {
      transition: opacity .22s ease, transform .22s ease;
    }
  `;
  document.head.appendChild(transStyle);

  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");

    // Only intercept same-origin, same-tab HTML links
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:") ||
      link.target === "_blank"
    )
      return;

    link.addEventListener("click", (e) => {
      e.preventDefault();
      document.body.classList.add("page-exit");
      setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  });

  // Fade back in when page loads (handles back-button too)
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-exit");
  });
})();
