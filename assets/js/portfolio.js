/* portfolio.js — improved, consolidated, accessible, performant */
(function () {
  "use strict";

  /* ----------------- Config & Data ----------------- */

  // If you want to replace sample projects with real ones, update this array.
  const PROJECTS = [
    {
      id: "p1",
      title: "Gesture-Based Presentation Controller",
      category: "ml",
      thumbnail: "assets/img/projects/presentation-controller.jpg",
      subtitle: "Control slides with hand gestures",
      tech: ["Python", "OpenCV", "MediaPipe"],
      overview:
        "A computer vision-based application that allows users to control presentation slides using hand gestures, eliminating the need for traditional input devices.",
      link: "https://github.com/Placement-25/Gesture-Based-Presentation-Controller",
    },
    {
      id: "p2",
      title: "Emogram",
      category: "ml",
      thumbnail: "assets/img/projects/emogram.jpg",
      subtitle: "Text emotion analysis & visualization",
      tech: ["Python", "NLP"],
      overview:
        "A Python package designed to analyze and visualize emotional content in text data, offering sentiment analysis and emotion detection capabilities.",
      link: "https://github.com/Placement-25/Emogram",
    },
    {
      id: "p3",
      title: "StudiMI",
      category: "web",
      thumbnail: "assets/img/projects/studimi.jpg",
      subtitle: "Student resource sharing platform",
      tech: ["React", "Node.js", "MongoDB"],
      overview:
        "A full-stack web application aimed at helping students share, access, and organize study resources efficiently, with features like user authentication and resource management.",
      link: "https://github.com/Placement-25/StudiMI",
    },
    {
      id: "p4",
      title: "USSD-Based Transaction System",
      category: "other",
      thumbnail: "assets/img/projects/ussd-system.jpg",
      subtitle: "Secure USSD transactions",
      tech: ["Node.js", "Express.js", "Twilio API"],
      overview:
        "A system that facilitates secure transactions via USSD codes, enhancing accessibility for users without internet connectivity.",
      link: "https://github.com/Arsh-2024/ARSH/tree/main/GurdianOTP",
    },
    {
      id: "p5",
      title: "LoadStream",
      category: "web",
      thumbnail: "assets/img/projects/loadstream.jpg",
      subtitle: "Adaptive video streaming",
      tech: ["JavaScript", "HTML5", "CSS3"],
      overview:
        "An adaptive streaming solution that adjusts video quality based on network conditions to provide seamless viewing experiences.",
      link: "https://github.com/Rohan00kumar/LoadStream",
    },
    {
      id: "p6",
      title: "Layra",
      category: "web",
      thumbnail: "assets/img/projects/layra.jpg",
      subtitle: "Interactive learning platform",
      tech: ["React", "Node.js", "MongoDB"],
      overview:
        "A platform designed to facilitate learning through interactive modules and assessments, promoting student engagement and knowledge retention.",
      link: "https://github.com/Placement-25/Layra",
    },
    {
      id: "p7",
      title: "KalmanFlow",
      category: "ml",
      thumbnail: "assets/img/projects/kalmanflow.jpg",
      subtitle: "Real-time data prediction",
      tech: ["Python", "NumPy"],
      overview:
        "An implementation of the Kalman Filter algorithm for real-time data smoothing and prediction, applicable in various fields like robotics and finance.",
      link: "https://github.com/Arsh-2024/KalmFlow",
    },
    {
      id: "p8",
      title: "Habitable Exoplanet Exploration",
      category: "other",
      thumbnail: "assets/img/projects/habitable-exoplanet.jpg",
      subtitle: "Explore habitable exoplanets",
      tech: ["React", "NASA APIs"],
      overview:
        "A web application that provides information and simulations related to the search for habitable exoplanets, integrating astronomical data and visualizations.",
      link: "https://github.com/Exo-Planetry/Cosmos_web",
    },
  ];


  const SAMPLE_REMOTE_PROJECTS = [
    /* optional dynamic fetch fallback - kept empty */
  ];

  /* ----------------- Helpers ----------------- */

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(selector, ctx = document) {
    return ctx.querySelector(selector);
  }
  function els(selector, ctx = document) {
    return Array.from(ctx.querySelectorAll(selector));
  }

  function debounce(fn, wait = 120) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  function createEl(tag, attrs = {}, children = "") {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k === "html") node.innerHTML = v;
      else node.setAttribute(k, v);
    }
    if (children && typeof children === "string") node.innerHTML += children;
    return node;
  }

  /* ----------------- Animations (safe) ----------------- */

  function revealWithClass(
    selector,
    cls = "visible",
    initialClass = "pre-reveal"
  ) {
    if (prefersReducedMotion) {
      // show immediately
      els(selector).forEach((s) => s.classList.add(cls));
      return;
    }
    // Use rAF for smoother paint
    requestAnimationFrame(() => {
      els(selector).forEach((el) => {
        if (!el.classList.contains(initialClass))
          el.classList.add(initialClass);
      });
      // small timeout so browser can paint initial state
      setTimeout(() => {
        els(selector).forEach((el) => el.classList.add(cls));
      }, 100);
    });
  }

  /* ----------------- Theme (uses data-theme on <html>) ----------------- */

  const themeToggle = el("#themeToggle");
  const THEME_KEY = "site-theme";

  function applyTheme(theme) {
    const html = document.documentElement;
    html.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-pressed",
        theme === "dark" ? "true" : "false"
      );
      // prefer simple text/icon changes — leave markup semantics to your UI
      themeToggle.innerHTML =
        theme === "dark"
          ? '<i class="bi bi-sun"></i>'
          : '<i class="bi bi-moon"></i>';
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta)
      meta.setAttribute("content", theme === "dark" ? "#050612" : "#f6f8fb");
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
      return;
    }
    const sys =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(sys ? "dark" : "light");
  }

  function toggleTheme() {
    const html = document.documentElement;
    const current =
      html.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  }

  /* ----------------- Smooth scroll for internal nav links ----------------- */

  function initSmoothScroll() {
    els('nav#navmenu a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // close bootstrap collapse if present
        const navCollapse = el("#navbarNav");
        if (
          navCollapse &&
          navCollapse.classList.contains("show") &&
          window.innerWidth < 992
        ) {
          // Bootstrap toggler might be preferred; we attempt to collapse
          const bsCollapse = bootstrap?.Collapse?.getInstance(navCollapse);
          if (bsCollapse && typeof bsCollapse.hide === "function")
            bsCollapse.hide();
          else navCollapse.classList.remove("show");
        }
      });
    });
  }

  /* ----------------- Projects rendering & filtering ----------------- */

  function createProjectCard(project) {
    const article = createEl("article", {
      class: "project-card",
      tabindex: "0",
      "data-category": project.category,
    });

    const thumb = createEl("img", {
      class: "project-thumb",
      "data-src": project.thumbnail || "",
      alt: `${project.title} thumbnail`,
      loading: "lazy",
    });

    const body = createEl("div", { class: "project-body" });
    const title = createEl("h3", {
      class: "project-title",
      html: project.title,
    });
    const sub = createEl("p", {
      class: "project-sub",
      html: project.subtitle || "",
    });

    const tagsWrap = createEl("div", { class: "project-tags" });
    (project.tech || []).forEach((t) => {
      tagsWrap.appendChild(createEl("span", { class: "tag", html: t }));
    });

    // Replace the button with an anchor
    const ctaWrap = createEl("div");
    const cta = createEl("a", {
      class: "project-cta",
      href: project.link || "#",
      target: "_blank",
      rel: "noopener noreferrer",
      html: "View",
    });
    ctaWrap.appendChild(cta);

    body.appendChild(title);
    body.appendChild(sub);
    body.appendChild(tagsWrap);
    body.appendChild(ctaWrap);

    article.appendChild(thumb);
    article.appendChild(body);

    return article;
  }


  function renderProjects(gridEl, projects) {
    gridEl.innerHTML = "";
    if (!projects || !projects.length) {
      gridEl.innerHTML = `<p class="muted text-center">No projects to show.</p>`;
      return;
    }
    const frag = document.createDocumentFragment();
    projects.forEach((p) => frag.appendChild(createProjectCard(p)));
    gridEl.appendChild(frag);
    // reveal
    revealWithClass(".project-card", "visible", "pre-reveal");
    // ensure lazy loading
    observeLazyImages(gridEl.querySelectorAll("img[data-src]"));
  }

  /* ----------------- Lazy image loading (shared observer) ----------------- */

  let imageObserver = null;
  function observeLazyImages(imgs) {
    if (!imgs || !imgs.length) return;
    if (prefersReducedMotion) {
      imgs.forEach((i) => {
        i.src = i.dataset.src || i.src;
        i.removeAttribute("data-src");
      });
      return;
    }
    if (!("IntersectionObserver" in window)) {
      imgs.forEach((i) => {
        i.src = i.dataset.src || i.src;
        i.removeAttribute("data-src");
      });
      return;
    }
    if (!imageObserver) {
      imageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute("data-src");
            }
            imageObserver.unobserve(img);
          });
        },
        { rootMargin: "200px 0px" }
      );
    }
    imgs.forEach((img) => imageObserver.observe(img));
  }

  /* ----------------- Modal (accessible focus trap) ----------------- */

  function createModalHandlers(modalEl, gridEl, projects) {
    if (!modalEl) return;

    const closeBtn = el(".modal-close", modalEl);
    const backdrop = el(".project-modal-backdrop", modalEl);
    const titleEl = el("#modal-title");
    const subtitleEl = el("#modal-subtitle");
    const overviewEl = el("#modal-overview");
    const techEl = el("#modal-tech");
    const screensEl = el("#modal-screens");
    const linkEl = el("#modal-link");

    let lastFocused = null;

    function showModal(project) {
      if (!project) return;
      lastFocused = document.activeElement;
      titleEl.textContent = project.title || "";
      subtitleEl.textContent = project.subtitle || "";
      overviewEl.textContent = project.overview || "";
      techEl.innerHTML = (project.tech || [])
        .map((t) => `<li>${t}</li>`)
        .join("");
      screensEl.innerHTML = (project.screens || [project.thumbnail || ""])
        .map((s) => `<img src="${s}" alt="${project.title} screenshot"/>`)
        .join("");
      linkEl.href = project.link || "#";
      modalEl.setAttribute("aria-hidden", "false");
      document.documentElement.classList.add("modal-open");
      document.body.style.overflow = "hidden";
      // focus management
      const focusable = getFocusableElements(modalEl);
      (focusable[0] || closeBtn).focus();
      trapFocus(modalEl);
    }

    function hideModal() {
      modalEl.setAttribute("aria-hidden", "true");
      document.documentElement.classList.remove("modal-open");
      document.body.style.overflow = "";
      releaseFocusTrap();
      if (lastFocused && typeof lastFocused.focus === "function")
        lastFocused.focus();
    }

    function delegateClick(e) {
      const btn = e.target.closest(".project-cta");
      if (!btn) return;
      const id = btn.getAttribute("data-id");
      const project = projects.find((p) => p.id === id);
      if (project) {
        // store current id for history or returning focus if needed
        titleEl.dataset.current = id;
        showModal(project);
      }
    }

    // close interactions
    closeBtn?.addEventListener("click", hideModal);
    backdrop?.addEventListener("click", hideModal);
    document.addEventListener("keydown", (ev) => {
      if (
        ev.key === "Escape" &&
        modalEl.getAttribute("aria-hidden") === "false"
      )
        hideModal();
    });

    // delegate grid clicks
    gridEl?.addEventListener("click", delegateClick);

    // keyboard open when card focused Enter/Space
    gridEl?.addEventListener("keydown", (ev) => {
      if (
        (ev.key === "Enter" || ev.key === " ") &&
        ev.target.closest(".project-card")
      ) {
        const card = ev.target.closest(".project-card");
        const id = card.querySelector(".project-cta")?.getAttribute("data-id");
        const project = projects.find((p) => p.id === id);
        if (project) showModal(project);
      }
    });

    return { showModal, hideModal };
  }

  /* Focus trap utilities */
  let _trapActive = false;
  let _trapContainer = null;
  let _trapHandler = null;

  function getFocusableElements(container) {
    const selectors = [
      'a[href]:not([tabindex^="-"])',
      "area[href]",
      "input:not([disabled]):not([type=hidden])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      "button:not([disabled])",
      "iframe",
      "object",
      "embed",
      "[contenteditable]",
      '[tabindex]:not([tabindex^="-"])',
    ];
    return Array.from(container.querySelectorAll(selectors.join(","))).filter(
      (el) => el.offsetParent !== null
    );
  }

  function trapFocus(container) {
    if (_trapActive) return;
    _trapActive = true;
    _trapContainer = container;
    const focusable = getFocusableElements(container);
    let first = focusable[0];
    let last = focusable[focusable.length - 1];

    _trapHandler = function (e) {
      if (!_trapActive) return;
      if (e.key !== "Tab") return;
      // shift + tab
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          (last || first).focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          (first || last).focus();
        }
      }
    };
    document.addEventListener("keydown", _trapHandler);
  }

  function releaseFocusTrap() {
    if (!_trapActive) return;
    document.removeEventListener("keydown", _trapHandler);
    _trapActive = false;
    _trapContainer = null;
    _trapHandler = null;
  }

  /* ----------------- Skills rendering ----------------- */

  function renderSkills(skillsRoot) {
    if (!skillsRoot) return;
    const skills = [
      { name: "Python", icon: "bi bi-filetype-py", type: "Language" },
      { name: "JavaScript", icon: "bi bi-filetype-js", type: "Language" },
      { name: "HTML/CSS", icon: "bi bi-filetype-html", type: "Language" },
      { name: "React", icon: "bi bi-lightning", type: "Framework" },
      { name: "Node.js", icon: "bi bi-node-plus", type: "Framework" },
      { name: "MongoDB", icon: "bi bi-database", type: "Database" },
      { name: "MySQL", icon: "bi bi-database-fill", type: "Database" },
      { name: "Machine Learning", icon: "bi bi-cpu", type: "Other" },
      { name: "Git", icon: "bi bi-git", type: "Other" },
    ];

    // group preserving your category titles (Languages, Frameworks, Databases, Other)
    const grouped = { Language: [], Framework: [], Database: [], Other: [] };
    skills.forEach((s) => {
      const key = s.type || "Other";
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(s);
    });

    // Build markup — semantic, accessible
    const wrapper = createEl("div", { class: "row" });
    const mapOrder = [
      ["Language", "Languages"],
      ["Framework", "Frameworks"],
      ["Database", "Databases"],
      ["Other", "Other"],
    ];
    mapOrder.forEach(([key, label]) => {
      // header row
      wrapper.appendChild(
        createEl("div", {
          class: "col-12 mb-2",
          html: `<h6 class="text-primary text-start mt-3 mb-2">${label}</h6>`,
        })
      );
      grouped[key].forEach((skill) => {
        const col = createEl("div", { class: "col-6 col-md-4 col-lg-3 mb-4" });
        const card = createEl("div", { class: "card text-center h-100 p-3" });
        const icon = createEl("i", { class: `${skill.icon} mb-2`, html: "" });
        icon.style.fontSize = "2rem";
        // color via CSS variables or leave default
        const title = createEl("h6", { class: "mb-1", html: skill.name });
        card.appendChild(icon);
        card.appendChild(title);
        col.appendChild(card);
        wrapper.appendChild(col);
      });
    });

    skillsRoot.innerHTML = "";
    skillsRoot.appendChild(wrapper);
    revealWithClass("#skills-list .card", "visible", "pre-reveal");
  }

  /* ----------------- Highlights rendering ----------------- */

  function renderHighlights(container) {
    if (!container) return;
    const highlights = [
      {
        title: "Bitsine Hackathon Winner",
        desc: "Won 1st prize at Bitsine college-level hackathon for innovative tech solution.",
      },
      {
        title: "ML for Habitable Exoplanet Exploration",
        desc: "Published research paper on machine learning for exoplanet habitability exploration.",
      },
    ];
    container.innerHTML = highlights
      .map(
        (h) => `
      <div class="col-12 col-md-6 mb-3">
        <div class="card h-100 p-3">
          <h6 class="mb-1">${h.title}</h6>
          <p class="mb-0 muted-small">${h.desc}</p>
        </div>
      </div>
    `
      )
      .join("");
    revealWithClass("#highlights-list .card", "visible", "pre-reveal");
  }

  /* ----------------- Contact form handling ----------------- */

  function initContactForm(form) {
    if (!form) return;
    const status = document.getElementById("formStatus");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (form.elements.name?.value || "").trim();
      const email = (form.elements.email?.value || "").trim();
      const message = (form.elements.message?.value || "").trim();
      if (!name || !email || !message) {
        if (status) {
          status.textContent = "Please fill all fields.";
          status.style.color = "var(--color-error)";
        }
        return;
      }
      if (status) {
        status.textContent = "Sending...";
        status.style.color = "var(--color-muted)";
      }
      // Simulated send — replace with real endpoint
      setTimeout(() => {
        if (status) {
          status.textContent = "Message sent! Thank you.";
          status.style.color = "var(--color-success)";
        }
        form.reset();
      }, 900);
    });
  }

  /* ----------------- Projects filter buttons ----------------- */

  function initProjectFilters(buttons, gridEl, allProjects) {
    if (!buttons || !gridEl) return;
    buttons.forEach((btn) =>
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const cat = btn.getAttribute("data-category");
        if (!cat || cat === "all") renderProjects(gridEl, allProjects);
        else
          renderProjects(
            gridEl,
            allProjects.filter((p) => p.category === cat)
          );
      })
    );
  }

  /* ----------------- Responsive helpers ----------------- */

  function handleSectionPadding() {
    document.querySelectorAll("section").forEach((sec) => {
      if (window.innerWidth < 576) sec.classList.add("px-2");
      else sec.classList.remove("px-2");
    });
  }

  /* ----------------- Initialization ----------------- */

  document.addEventListener("DOMContentLoaded", function () {
    // Start theme
    initTheme();
    if (themeToggle) {
      themeToggle.addEventListener("click", toggleTheme);
      themeToggle.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleTheme();
        }
      });
    }

    // Smooth nav scroller
    initSmoothScroll();

    // Reveal main sections/cards
    revealWithClass(".section", "visible", "pre-reveal");
    revealWithClass(".card", "visible", "pre-reveal");

    // Hero entrance
    const hero = el("#home .container");
    if (hero && !prefersReducedMotion) {
      hero.style.opacity = "0";
      hero.style.transform = "translateY(30px)";
      setTimeout(() => {
        hero.style.transition = "all 0.8s cubic-bezier(.77,0,.18,1)";
        hero.style.opacity = "1";
        hero.style.transform = "none";
      }, 180);
    }

    // Projects: render initial set and wire modal
    const projectsGrid = el("#projects-grid") || el("#projects-list");
    if (projectsGrid) {
      // If you have a fetch, you can swap this with real remote fetch
      const initialProjects =
        Array.isArray(PROJECTS) && PROJECTS.length
          ? PROJECTS
          : SAMPLE_REMOTE_PROJECTS;
      renderProjects(projectsGrid, initialProjects);
      const filterButtons =
        els(".proj-filter") || els(".project-categories button");
      initProjectFilters(filterButtons, projectsGrid, initialProjects);

      // Modal handlers
      const modalEl = el("#project-modal");
      createModalHandlers(modalEl, projectsGrid, initialProjects);
    }

    // Skills rendering
    const skillsRoot = el("#skills-list");
    renderSkills(skillsRoot);

    // Highlights
    renderHighlights(el("#highlights-list"));

    // Contact form
    initContactForm(el("#contactForm"));

    // Resize handling debounced
    const onResize = debounce(handleSectionPadding, 140);
    window.addEventListener("resize", onResize);
    handleSectionPadding();
  });

  /* ----------------- Expose small debug API (optional) ----------------- */
  // window.__portfolio = { renderProjects, applyTheme }; // uncomment for dev debugging
})();
