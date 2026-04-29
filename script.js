/* ============================================================
   A1 MINI MARKET — Global Script
   ============================================================ */

/* ---- Mobile Menu ---- */
const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-menu");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("open");
    document.body.style.overflow = "hidden";
  });
}
if (closeBtn && mobileMenu) {
  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    document.body.style.overflow = "";
  });
  mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
}

/* ---- Scroll Reveal ---- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
  );
  els.forEach((el) => io.observe(el));
}

/* ---- Nav scroll state ---- */
const nav = document.querySelector(".nav");
if (nav) {
  window.addEventListener(
    "scroll",
    () => {
      nav.style.background =
        window.scrollY > 40 ? "rgba(10, 7, 4, 0.94)" : "rgba(10, 7, 4, 0.82)";
    },
    { passive: true },
  );
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", initReveal);
window.addEventListener("load", initReveal);
