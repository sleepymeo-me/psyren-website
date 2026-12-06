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
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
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

  // Reader Workbench Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".device-panel");
  if (tabBtns.length && panels.length) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-panel");
        tabBtns.forEach(function (b) { b.classList.remove("active"); });
        panels.forEach(function (p) { p.classList.remove("active"); });
        btn.classList.add("active");
        const el = document.getElementById("panel-" + target);
        if (el) el.classList.add("active");
      });
    });
  }

  // Paper Tone Swatches
  const swatches = document.querySelectorAll(".swatch");
  const deviceCanvas = document.getElementById("deviceCanvas");
  if (swatches.length && deviceCanvas) {
    swatches.forEach(function (sw) {
      sw.addEventListener("click", function () {
        const paper = sw.getAttribute("data-paper");
        swatches.forEach(function (s) { s.classList.remove("active"); });
        sw.classList.add("active");
        deviceCanvas.setAttribute("data-paper", paper);
      });
    });
  }

  // Font Size Stepper
  const liveExcerpt = document.getElementById("liveExcerpt");
  const fontDown = document.getElementById("fontDown");
  const fontUp = document.getElementById("fontUp");
  let sizeRem = 1.04;
  if (liveExcerpt && fontDown && fontUp) {
    fontDown.addEventListener("click", function () {
      sizeRem = Math.max(0.88, +(sizeRem - 0.06).toFixed(2));
      liveExcerpt.style.fontSize = sizeRem + "rem";
    });
    fontUp.addEventListener("click", function () {
      sizeRem = Math.min(1.24, +(sizeRem + 0.06).toFixed(2));
      liveExcerpt.style.fontSize = sizeRem + "rem";
    });
  }

  // Interactive Vector Signature Pad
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
      ctx.lineWidth = 2.1;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }
    resizeSig();
    window.addEventListener("resize", resizeSig);

    function pt(e) {
      const rect = sigCanvas.getBoundingClientRect();
      const src = e.touches ? e.touches[0] : e;
      return { x: src.clientX - rect.left, y: src.clientY - rect.top };
    }
    function start(e) {
      drawing = true;
      ctx.strokeStyle = root.getAttribute("data-theme") === "dark" ? "#34d399" : "#0b4f35";
      const p = pt(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }
    function move(e) {
      if (!drawing) return;
      if (e.cancelable) e.preventDefault();
      const p = pt(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    function end() { drawing = false; }

    sigCanvas.addEventListener("mousedown", start);
    sigCanvas.addEventListener("mousemove", move);
    window.addEventListener("mouseup", end);
    sigCanvas.addEventListener("touchstart", start, { passive: false });
    sigCanvas.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", end);

    if (sigClear) {
      sigClear.addEventListener("click", function () {
        ctx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
      });
    }
  }

  // Translator Demo
  const langButtons = document.querySelectorAll(".lang-btn");
  const quoteEl = document.getElementById("translationQuote");
  const metaEl = document.getElementById("translationMeta");
  const samples = {
    jp: {
      quote: "「この本はインターネットなしでも、すべてのページを瞬時に開けます。」",
      meta: "Japanese script detected locally via on-device ML Kit OCR."
    },
    en: {
      quote: "“This book opens every page immediately, even without an internet connection.”",
      meta: "Translated offline and auto-fitted to the original column or speech bubble."
    },
    bn: {
      quote: "“ইন্টারনেট ছাড়াই এই বইয়ের প্রতিটি পাতা মুহূর্তের মধ্যে খোলা যায়।”",
      meta: "Supports Bengali, Devanagari, Japanese, Korean, Chinese, and Latin scripts."
    }
  };
  if (langButtons.length && quoteEl) {
    langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const item = samples[btn.getAttribute("data-lang")];
        if (!item) return;
        langButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        quoteEl.textContent = item.quote;
        metaEl.textContent = item.meta;
      });
    });
  }

  // Format Search + Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const formatItems = document.querySelectorAll(".format-item");
  const searchInput = document.getElementById("formatSearch");
  let currentCat = "all";

  function updateFormats() {
    const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visible = 0;
    formatItems.forEach(function (el) {
      const catOk = currentCat === "all" || el.getAttribute("data-category") === currentCat;
      const qOk = !q || el.textContent.toLowerCase().includes(q);
      el.style.display = catOk && qOk ? "block" : "none";
      if (catOk && qOk) visible++;
    });
    const empty = document.getElementById("formatEmpty");
    if (empty) empty.hidden = visible !== 0;
  }
  if (filterBtns.length && formatItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentCat = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        updateFormats();
      });
    });
  }
  if (searchInput) searchInput.addEventListener("input", updateFormats);

  // Quiet Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }
})();

(function () {
  const tabs = Array.from(document.querySelectorAll('.showcase-tab'));
  const image = document.getElementById('showcaseImage');
  if (!tabs.length || !image) return;
  const screens = {
    tools: { number: '01', image: 'assets/app/tools.webp', alt: "Psyren's tools screen with PDF, editing and calculator tools", title: 'A whole toolkit, right here.', description: 'Merge and annotate PDFs, convert files, write notes, and use calculators—all from one thoughtfully organized space.', pills: ['PDF tools', 'Editors', 'Converters'] },
    reader: { number: '02', image: 'assets/app/reader.webp', alt: 'Psyren document reader with reading settings open', title: 'A reader that fits your rhythm.', description: 'Make the page your own with adjustable layouts, brightness, auto-scroll, and read-aloud controls.', pills: ['Reading settings', 'Auto-scroll', 'Read aloud'] },
    exam: { number: '03', image: 'assets/app/exam.webp', alt: 'Psyren exam practice screen showing a multiple-choice question', title: 'Practice with purpose.', description: 'Prepare for your next exam with mock tests, question navigation, and a workspace made for focused study.', pills: ['Mock tests', 'Study', 'Self-test'] }
  };
  function select(tab, moveFocus) {
    const item = screens[tab.dataset.showcase];
    if (!item) return;
    tabs.forEach(function (button) { const active = button === tab; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1; });
    image.src = item.image; image.alt = item.alt;
    document.getElementById('showcaseNumber').textContent = item.number;
    document.getElementById('showcaseTitle').textContent = item.title;
    document.getElementById('showcaseDescription').textContent = item.description;
    const pills = document.getElementById('showcasePills');
    pills.replaceChildren(...item.pills.map(function (label) { const span = document.createElement('span'); span.textContent = label; return span; }));
    if (moveFocus) tab.focus();
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { select(tab, false); });
    tab.addEventListener('keydown', function (event) {
      let next;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault(); select(tabs[next], true);
    });
  });
})();
