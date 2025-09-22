// Circular reveal and scale-in for sections and cards
function animateCircularReveal(selector) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(selector).forEach((el) => {
    el.classList.add("circular-reveal");
    setTimeout(() => {
      el.classList.add("visible");
    }, 100);
  });
}
function animateScaleIn(selector) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(selector).forEach((el) => {
    el.classList.add("scale-in");
    setTimeout(() => {
      el.classList.add("visible");
    }, 100);
  });
}

// Animate main sections on load
animateCircularReveal(".section");
// Dark/Light mode toggle
const themeToggle = document.getElementById("themeToggle");
function setTheme(mode) {
  document.body.classList.remove("light-mode", "dark-mode");
  document.body.classList.add(mode + "-mode");
  themeToggle.innerHTML =
    mode === "dark"
      ? '<i class="bi bi-sun"></i>'
      : '<i class="bi bi-moon"></i>';
  localStorage.setItem("theme", mode);
}
function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}
function applyInitialTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    setTheme(savedTheme);
  } else {
    setTheme(getSystemTheme());
  }
}
if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    const current = document.body.classList.contains("dark-mode")
      ? "dark"
      : "light";
    setTheme(current === "dark" ? "light" : "dark");
  });
  applyInitialTheme();
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", function (e) {
      if (!localStorage.getItem("theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    });
}
// portfolio.js
// Pro developer features: mobile-first, dynamic, animated, clean

document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle (Bootstrap handles hamburger, so custom icon removed)
  // If you use Bootstrap's navbar-toggler, it will handle hamburger automatically.
  // Smooth scroll for nav links
  document.querySelectorAll("nav#navmenu a").forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: "smooth" });
        if (window.innerWidth < 992)
          document.getElementById("navmenu").classList.remove("show");
      }
    });
  });

  // Animate hero section on load
  const hero = document.querySelector("#home .container");
  if (hero) {
    hero.style.opacity = 0;
    hero.style.transform = "translateY(30px)";
    setTimeout(() => {
      hero.style.transition = "all 0.8s cubic-bezier(.77,0,.18,1)";
      hero.style.opacity = 1;
      hero.style.transform = "none";
    }, 200);
  }

  // Simulate dynamic fetch for projects
  function fetchProjects() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            title: "Sentiments-based Recommendation System",
            description:
              "AI-powered system that recommends content based on user sentiment analysis.",
            link: "#",
            tags: ["AI", "NLP", "Python"],
            category: "ml",
          },
          {
            title: "Studimi Study Material Website",
            description:
              "A platform for sharing and accessing study materials collaboratively.",
            link: "#",
            tags: ["Web", "Node.js", "React"],
            category: "web",
          },
          {
            title: "Adaptive Load Balancer",
            description:
              "A dynamic load balancer for distributed systems, optimizing resource allocation.",
            link: "#",
            tags: ["ML", "Python", "AI"],
            category: "other",
          },
          {
            title: "USSD-based Banking Transaction System",
            description:
              "Secure banking transactions via USSD for feature phones and low-connectivity regions.",
            link: "#",
            tags: ["FinTech", "USSD", "Security"],
            category: "other",
          },
          {
            title: "Gesture-based Presentation Controller",
            description:
              "Control presentations using hand gestures and computer vision.",
            link: "#",
            tags: ["AI", "CV",],
            category: "ml",
          },
          {
            title: "AI Bots",
            description:
              "A suite of intelligent bots for automation and productivity.",
            link: "#",
            tags: ["AI", "Automation", "Python"],
            category: "ml",
          },
        ]);
      }, 600);
    });
  }

  // Render projects with animation and category filter
  const projectsList = document.getElementById("projects-list");
  let allProjects = [];
  function renderProjects(projects) {
    projectsList.innerHTML = "";
    projects.forEach((project, i) => {
      const col = document.createElement("div");
      col.className =
        "col-12 col-sm-10 col-md-6 col-lg-4 mb-4 d-flex align-items-stretch";
      col.innerHTML = `
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${project.title}</h5>
            <p class="card-text">${project.description}</p>
            <div class="mb-2">
              ${project.tags
                .map(
                  (tag) => `<span class='badge bg-secondary me-1'>${tag}</span>`
                )
                .join("")}
            </div>
            ${
              project.link
                ? `<a href="${project.link}" class="btn btn-outline-primary btn-sm" target="_blank">View Project</a>`
                : ""
            }
          </div>
        </div>
      `;
      projectsList.appendChild(col);
    });
    animateScaleIn("#projects-list .card");
    if (projects.length === 0) {
      projectsList.innerHTML =
        "<div class='text-center py-4'>No projects found in this category.</div>";
    }
  }
  if (projectsList) {
    projectsList.innerHTML =
      "<div class='text-center py-4'>Loading projects...</div>";
    fetchProjects().then((projects) => {
      allProjects = projects;
      renderProjects(allProjects);
    });
    // Category filter
    const categoryBtns = document.querySelectorAll(
      ".project-categories button"
    );
    categoryBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        categoryBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const cat = btn.getAttribute("data-category");
        if (cat === "all") {
          renderProjects(allProjects);
        } else {
          renderProjects(allProjects.filter((p) => p.category === cat));
        }
      });
    });
  }
  // Render skills section
  const skillsList = document.getElementById("skills-list");
  if (skillsList) {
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
    // Group by type
    const grouped = {
      Language: [],
      Framework: [],
      Database: [],
      Other: [],
    };
    skills.forEach((skill) => grouped[skill.type].push(skill));
    skillsList.innerHTML = `
      <div class="row">
        <div class="col-12 mb-2"><h6 class="text-primary text-start mt-3 mb-2">Languages</h6></div>
        ${grouped.Language.map(
          (skill) => `
          <div class="col-6 col-md-4 col-lg-3 mb-4">
            <div class="card text-center h-100 p-3">
              <i class="${skill.icon} mb-2" style="font-size:2rem;color:#0d6efd;"></i>
              <h6 class="mb-1">${skill.name}</h6>
            </div>
          </div>
        `
        ).join("")}
        <div class="col-12 mb-2"><h6 class="text-primary text-start mt-3 mb-2">Frameworks</h6></div>
        ${grouped.Framework.map(
          (skill) => `
          <div class="col-6 col-md-4 col-lg-3 mb-4">
            <div class="card text-center h-100 p-3">
              <i class="${skill.icon} mb-2" style="font-size:2rem;color:#0d6efd;"></i>
              <h6 class="mb-1">${skill.name}</h6>
            </div>
          </div>
        `
        ).join("")}
        <div class="col-12 mb-2"><h6 class="text-primary text-start mt-3 mb-2">Databases</h6></div>
        ${grouped.Database.map(
          (skill) => `
          <div class="col-6 col-md-4 col-lg-3 mb-4">
            <div class="card text-center h-100 p-3">
              <i class="${skill.icon} mb-2" style="font-size:2rem;color:#0d6efd;"></i>
              <h6 class="mb-1">${skill.name}</h6>
            </div>
          </div>
        `
        ).join("")}
        <div class="col-12 mb-2"><h6 class="text-primary text-start mt-3 mb-2">Other</h6></div>
        ${grouped.Other.map(
          (skill) => `
          <div class="col-6 col-md-4 col-lg-3 mb-4">
            <div class="card text-center h-100 p-3">
              <i class="${skill.icon} mb-2" style="font-size:2rem;color:#0d6efd;"></i>
              <h6 class="mb-1">${skill.name}</h6>
            </div>
          </div>
        `
        ).join("")}
      </div>
    `;
    animateScaleIn("#skills-list .card");
  }

  // Render highlights section
  const highlightsList = document.getElementById("highlights-list");
  if (highlightsList) {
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
    highlightsList.innerHTML = highlights
      .map(
        (h) => `
      <div class="col-12 col-md-6 mb-3">
        <div class="card h-100 p-3">
          <h6 class="mb-1">${h.title}</h6>
          <p class="mb-0 text-muted">${h.desc}</p>
        </div>
      </div>
    `
      )
      .join("");
    animateScaleIn("#highlights-list .card");
  }

  // Contact form logic with validation and animation
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      // Validate
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      if (!name || !email || !message) {
        formStatus.textContent = "Please fill all fields.";
        formStatus.style.color = "#dc3545";
        return;
      }
      formStatus.textContent = "Sending...";
      formStatus.style.color = "#0d6efd";
      setTimeout(() => {
        formStatus.textContent = "Message sent! Thank you.";
        formStatus.style.color = "#198754";
        contactForm.reset();
      }, 1200);
    });
  }

  // Make sections full width on mobile
  function handleResize() {
    document.querySelectorAll("section").forEach((sec) => {
      if (window.innerWidth < 576) {
        sec.classList.add("px-2");
      } else {
        sec.classList.remove("px-2");
      }
    });
  }
  window.addEventListener("resize", handleResize);
  handleResize();
});
