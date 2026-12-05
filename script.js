(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("psyren-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = saved || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", initialTheme);

  const themeBtn = document.getElementById("themeToggle");
  function syncThemeIcon() {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    themeBtn.textContent = isDark ? "☀" : "☾";
  }
  syncThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("psyren-theme", next);
      syncThemeIcon();
    });
  }

  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const formatBadges = document.querySelectorAll(".format-badge");
  if (filterButtons.length && formatBadges.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const category = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        formatBadges.forEach(function (badge) {
          const match = category === "all" || badge.getAttribute("data-category") === category;
          badge.style.display = match ? "inline-flex" : "none";
        });
      });
    });
  }
})();
