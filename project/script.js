document.addEventListener("DOMContentLoaded", () => {
  // 1. Add a dark-mode toggle button to the navbar
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    const themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "theme-toggle";
    themeBtn.textContent = "Dark Mode";

    themeBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-theme");
      themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    });

    navbar.appendChild(themeBtn);
  }

  // 2. Smooth scroll for anchor links (like #about, #services, #contact)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const targetEl = targetId && targetId.length > 1 ? document.querySelector(targetId) : null;
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});