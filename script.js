document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme") || "light";

  document.documentElement.setAttribute("data-theme", savedTheme);
  toggleBtn.innerText =
    savedTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

  toggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    toggleBtn.innerText =
      nextTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
  });
});
