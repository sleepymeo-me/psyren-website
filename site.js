(() => {
  "use strict";
  const menu = document.getElementById("navLinks");
  const menuButton = document.getElementById("mobileMenuBtn");
  function closeMenu() {
    if (!menu || !menuButton) return;
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    menuButton.textContent = "☰";
  }
  if (menu && menuButton) {
    menuButton.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menuButton.textContent = open ? "×" : "☰";
    });
    menu
      .querySelectorAll("a")
      .forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        closeMenu();
        menuButton.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".site-header")) closeMenu();
    });
    window
      .matchMedia("(min-width: 651px)")
      .addEventListener("change", closeMenu);
  }
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const screens = {
    tools: {
      title: "Big on possibility.\nEasy on your day.",
      copy: "A whole creative toolkit, without the clutter. Edit PDFs, build an HTML page, write notes, and explore more—all from one place.",
      chips: ["PDF tools", "HTML & Markdown", "Web App Viewer"],
      alt: "Psyren Tools screen with PDF tools, HTML and Markdown editors, and Web App Viewer",
      link: "Get to know the tools",
      href: "how-to-use.html",
    },
    reader: {
      title: "Less distraction.\nMore just-one-more-page.",
      copy: "Make your reading feel right with adjustable settings, auto-scroll, and read-aloud controls. A thoughtful space for a little more focus.",
      chips: ["Reading settings", "Auto-scroll", "Read aloud"],
      alt: "Psyren reader with reading controls and page settings open",
      link: "Start your reading journey",
      href: "how-to-use.html#getting-started",
    },
    exam: {
      title: "A little practice.\nA lot more confidence.",
      copy: "Make time for active recall. Explore exam practice, work through questions, and give your study sessions a little more structure.",
      chips: ["Exam preparation", "Practice questions", "Focused study"],
      alt: "Psyren exam practice screen with a multiple-choice question and question navigation",
      link: "Build a better study flow",
      href: "how-to-use.html#study",
    },
  };
  const tabs = [...document.querySelectorAll("[data-screen]")];
  function selectScreen(tab, focus = false) {
    const key = tab.dataset.screen;
    const screen = screens[key];
    if (!screen) return;
    tabs.forEach((button) => {
      const active = button === tab;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    const title = document.getElementById("product-title");
    title.replaceChildren(
      ...screen.title
        .split("\n")
        .flatMap((line, i) =>
          i
            ? [document.createElement("br"), document.createTextNode(line)]
            : [document.createTextNode(line)],
        ),
    );
    document.getElementById("product-copy").textContent = screen.copy;
    document.getElementById("product-chips").replaceChildren(
      ...screen.chips.map((text) => {
        const chip = document.createElement("span");
        chip.textContent = text;
        return chip;
      }),
    );
    const image = document.getElementById("product-image");
    image.src = `assets/app/${key}.webp`;
    image.alt = screen.alt;
    const link = document.getElementById("product-link");
    link.replaceChildren(document.createTextNode(screen.link + " "));
    const arrow = document.createElement("span");
    arrow.textContent = "↗";
    arrow.setAttribute("aria-hidden", "true");
    link.append(arrow);
    link.href = screen.href;
    document
      .getElementById("product-panel")
      .setAttribute("aria-labelledby", tab.id);
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectScreen(tab));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (event.key === "ArrowLeft")
        next = (i - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      selectScreen(tabs[next], true);
    });
  });

  const topics = {
    biology: [
      "BIOLOGY",
      "photosynthesis",
      "an inline SVG process diagram with text labels",
    ],
    physics: [
      "PHYSICS",
      "distance, displacement, speed, and velocity",
      "an inline SVG distance-time graph with labeled axes, units, and a text explanation of its slope",
    ],
    history: [
      "HISTORY",
      "the causes and key events of the Industrial Revolution",
      "an inline SVG timeline with dates, clear labels, and a discussion of cause and effect",
    ],
    coding: [
      "CODING",
      "Python variables, loops, and functions",
      "an inline SVG flowchart and worked code examples with expected output",
    ],
    language: [
      "LANGUAGES",
      "English verb tenses for a Bengali-speaking learner",
      "an inline SVG tense timeline and paired Bengali-English examples",
    ],
  };
  document.querySelectorAll("[data-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-topic]").forEach((el) => {
        const active = el === button;
        el.classList.toggle("active", active);
        el.setAttribute("aria-pressed", String(active));
      });
      const [label, topic, visual] = topics[button.dataset.topic];
      document.getElementById("prompt-label").textContent =
        `YOUR STARTER PROMPT / ${label}`;
      document.getElementById("ai-prompt").textContent =
        `Create a beginner-friendly study page about ${topic} for a secondary-school student.\n\nReturn one complete index.html file with embedded CSS and JavaScript. Make it responsive for an Android screen, readable, keyboard accessible, and usable offline. Do not use CDNs, external fonts, remote images, APIs, or tracking.\n\nInclude: a topic menu, learning goals, a step-by-step explanation, ${visual}, a comparison table, a glossary, and 5 quiz questions with answer explanations. Add a short recap and mark any facts that need verification.\n\nUse clear headings, high contrast, and large tap targets. Keep all data inside the file. Return the full HTML code, not a description of the page.`;
    });
  });
  document.querySelectorAll("[data-copy]").forEach((button) => {
    const original = button.textContent;
    button.setAttribute("aria-live", "polite");
    button.addEventListener("click", async () => {
      const element = document.getElementById(button.dataset.copy);
      const text = element.textContent;
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch (_) {
        /* An embedded browser may deny clipboard permission. */
      }
      if (!copied) {
        const input = document.createElement("textarea");
        input.value = text;
        input.style.cssText = "position:fixed;left:-9999px;top:0";
        document.body.append(input);
        input.select();
        try {
          copied = document.execCommand("copy");
        } catch (_) {
          copied = false;
        }
        input.remove();
        button.focus();
      }
      if (!copied) {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(element);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      button.textContent = copied ? "Copied ✓" : "Select & copy";
      window.setTimeout(() => {
        button.textContent = original;
      }, 2500);
    });
  });

  const guideSections = [...document.querySelectorAll(".guide-section")];
  const sidebarLinks = [...document.querySelectorAll(".guide-sidebar nav a")];
  if (guideSections.length) {
    let scheduled = false;
    function updateGuide() {
      let active = guideSections[0];
      guideSections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 170) active = section;
      });
      sidebarLinks.forEach((link) => {
        const selected = link.hash === "#" + active.id;
        link.classList.toggle("active", selected);
        if (selected) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = document.querySelector(".guide-progress");
      if (progress)
        progress.style.width = `${scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0}%`;
      scheduled = false;
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!scheduled) {
          scheduled = true;
          window.requestAnimationFrame(updateGuide);
        }
      },
      { passive: true },
    );
    updateGuide();
  }
})();
