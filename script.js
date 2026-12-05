(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("psyren-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

  const themeBtn = document.getElementById("themeToggle");
  function syncThemeIcon() {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeBtn.innerHTML = isDark
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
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

  // Mobile Menu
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

  // Hero Interactive Reader Tabs
  const stageTabs = document.querySelectorAll(".stage-tab");
  const stagePanels = document.querySelectorAll(".stage-panel");
  if (stageTabs.length && stagePanels.length) {
    stageTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const target = tab.getAttribute("data-panel");
        stageTabs.forEach(function (t) { t.classList.remove("active"); });
        stagePanels.forEach(function (p) { p.classList.remove("active"); });
        tab.classList.add("active");
        const activePanel = document.getElementById("panel-" + target);
        if (activePanel) activePanel.classList.add("active");
      });
    });
  }

  // Hero Paper Swatches
  const swatches = document.querySelectorAll(".swatch");
  const canvas = document.getElementById("stageCanvas");
  if (swatches.length && canvas) {
    swatches.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const paper = btn.getAttribute("data-paper");
        swatches.forEach(function (s) { s.classList.remove("active"); });
        btn.classList.add("active");
        canvas.setAttribute("data-paper", paper);
      });
    });
  }

  // Hero Live Font Stepper
  const excerpt = document.getElementById("liveExcerpt");
  const fontDown = document.getElementById("fontDown");
  const fontUp = document.getElementById("fontUp");
  let fontSize = 0.96;
  if (excerpt && fontDown && fontUp) {
    fontDown.addEventListener("click", function () {
      fontSize = Math.max(0.82, +(fontSize - 0.06).toFixed(2));
      excerpt.style.fontSize = fontSize + "rem";
    });
    fontUp.addEventListener("click", function () {
      fontSize = Math.min(1.18, +(fontSize + 0.06).toFixed(2));
      excerpt.style.fontSize = fontSize + "rem";
    });
  }

  // Interactive Signature Pad
  const sigCanvas = document.getElementById("sigCanvas");
  const sigClear = document.getElementById("sigClear");
  if (sigCanvas && sigCanvas.getContext) {
    const ctx = sigCanvas.getContext("2d");
    let drawing = false;
    function resizeSig() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const rect = sigCanvas.getBoundingClientRect();
      if (!rect.width) return;
      sigCanvas.width = rect.width * ratio;
      sigCanvas.height = rect.height * ratio;
      ctx.scale(ratio, ratio);
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = root.getAttribute("data-theme") === "dark" ? "#34d399" : "#14532d";
    }
    resizeSig();
    window.addEventListener("resize", resizeSig);

    function getPos(e) {
      const rect = sigCanvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      return { x: pt.clientX - rect.left, y: pt.clientY - rect.top };
    }
    function startDraw(e) {
      drawing = true;
      ctx.strokeStyle = root.getAttribute("data-theme") === "dark" ? "#34d399" : "#14532d";
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    }
    function moveDraw(e) {
      if (!drawing) return;
      if (e.cancelable) e.preventDefault();
      const pos = getPos(e);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
    function endDraw() { drawing = false; }

    sigCanvas.addEventListener("mousedown", startDraw);
    sigCanvas.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    sigCanvas.addEventListener("touchstart", startDraw, { passive: false });
    sigCanvas.addEventListener("touchmove", moveDraw, { passive: false });
    window.addEventListener("touchend", endDraw);

    if (sigClear) {
      sigClear.addEventListener("click", function () {
        ctx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
      });
    }
  }

  // Interactive Translator Demo
  const langButtons = document.querySelectorAll(".lang-btn");
  const bubbleLabel = document.getElementById("bubbleLabel");
  const bubbleText = document.getElementById("bubbleText");
  const bubbleNote = document.getElementById("bubbleNote");
  const translations = {
    jp: {
      label: "ORIGINAL · JAPANESE OCR DETECTED",
      text: "「この本はインターネットなしでも、すべてのページを瞬時に開けます。」",
      note: "Detected on-device with ML Kit Japanese script recognizer."
    },
    en: {
      label: "TRANSLATED · ENGLISH (OFFLINE PACK)",
      text: "“This book opens every page instantaneously—even without an internet connection.”",
      note: "Auto-fitted inside the original speech bubble or column margin."
    },
    bn: {
      label: "TRANSLATED · BENGALI (বাংলা)",
      text: "“ইন্টারনেট ছাড়াই এই বইয়ের প্রতিটি পাতা মুহূর্তের মধ্যে খোলা যায়।”",
      note: "Supports Bengali, Hindi/Devanagari, Japanese, Korean, Chinese & Latin scripts."
    }
  };
  if (langButtons.length && bubbleText) {
    langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-lang");
        const item = translations[key];
        if (!item) return;
        langButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        bubbleLabel.textContent = item.label;
        bubbleText.textContent = item.text;
        bubbleNote.textContent = item.note;
      });
    });
  }

  // Format Category Filter + Live Search
  const filterButtons = document.querySelectorAll(".filter-btn");
  const formatBadges = document.querySelectorAll(".format-badge");
  const formatSearch = document.getElementById("formatSearch");
  let activeCategory = "all";

  function applyFormatFilters() {
    const query = (formatSearch ? formatSearch.value : "").trim().toLowerCase();
    formatBadges.forEach(function (badge) {
      const cat = badge.getAttribute("data-category");
      const text = badge.textContent.toLowerCase();
      const catMatch = activeCategory === "all" || cat === activeCategory;
      const queryMatch = !query || text.includes(query);
      badge.style.display = catMatch && queryMatch ? "flex" : "none";
    });
  }

  if (filterButtons.length && formatBadges.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        applyFormatFilters();
      });
    });
  }
  if (formatSearch) {
    formatSearch.addEventListener("input", applyFormatFilters);
  }

  // Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }
})();
