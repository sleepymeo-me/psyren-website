/* Run in <head>, before styles, to apply a saved theme without a light flash. */
(() => {
  "use strict";
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "psyren-theme";
  const valid = (value) => value === "light" || value === "dark";
  let preference = null;
  try {
    const saved = window.localStorage.getItem(key);
    if (valid(saved)) preference = saved;
  } catch (_) {
    /* The toggle still works when storage is unavailable. */
  }

  function apply() {
    const theme = preference || (media.matches ? "dark" : "light");
    const dark = theme === "dark";
    root.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#121214" : "#fafafa");
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.hidden = false;
      button.setAttribute("aria-checked", String(dark));
      button.title = `Switch to ${dark ? "light" : "dark"} theme`;
      const label = button.querySelector("[data-theme-label]");
      if (label) label.textContent = dark ? "Dark" : "Light";
    });
  }
  apply();
  media.addEventListener("change", () => {
    if (!preference) apply();
  });
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) {
      preference = valid(event.newValue) ? event.newValue : null;
      apply();
    }
  });
  document.addEventListener(
    "DOMContentLoaded",
    () => {
      apply();
      document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
        button.addEventListener("click", () => {
          preference = root.dataset.theme === "dark" ? "light" : "dark";
          try {
            window.localStorage.setItem(key, preference);
          } catch (_) {
            /* In-memory preference remains usable. */
          }
          apply();
        });
      });
    },
    { once: true },
  );
})();
