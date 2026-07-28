// Shared behavior + shared data across all pages

// Mobile nav toggle
function initNav() {
  const burger = document.getElementById("burgerBtn");
  const navLinks = document.getElementById("navLinks");
  if (!burger || !navLinks) return;
  burger.addEventListener("click", () => {
    const showing = navLinks.style.display === "flex";
    navLinks.style.display = showing ? "none" : "flex";
    navLinks.style.flexDirection = "column";
    navLinks.style.position = "absolute";
    navLinks.style.top = "84px";
    navLinks.style.left = "20px";
    navLinks.style.right = "20px";
    navLinks.style.background = "var(--bg-alt)";
    navLinks.style.borderRadius = "16px";
    navLinks.style.zIndex = "200";
  });

  // Mark active link based on current page
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    } else {
      a.classList.remove("active");
    }
  });
}

// Marquee content
function initMarquee() {
  const track = document.getElementById("marqueeTrack");
  if (!track) return;
  const marqueeItems = [
    "Frontend Developer",
    "Frontend Engineer",
    "Web Development",
    "React Developer",
    "Next.js Developer",
    "UI Development",
    "Responsive Web Design",
  ];
  const html = marqueeItems.map((i) => `<span>${i}</span>`).join("");
  track.innerHTML = html + html;
}

// Shared services data (used on home teaser + full services page)
const SERVICES = [
  {
    icon: "💻",
    title: "Frontend Development",
    short:
      "Building clean, responsive, and maintainable user interfaces across all devices.",
    includes: [
      "Component architecture",
      "Responsive layout engineering",
      "Design system integration",
    ],
  },
  {
    icon: "⚡",
    title: "Web Performance Optimization",
    short:
      "Optimizing load times, rendering performance, and web vitals for smooth user experiences.",
    includes: [
      "Core Web Vitals tuning",
      "Code splitting & lazy loading",
      "Asset optimization",
    ],
  },
  {
    icon: "⚛️",
    title: "React & Next.js Apps",
    short:
      "Scalable single-page and server-rendered web applications built with modern frameworks.",
    includes: [
      "React component architecture",
      "Next.js SSR & static sites",
      "State management & routing",
    ],
  },
  {
    icon: "🎨",
    title: "Responsive Web Development",
    short:
      "Building modern websites that render beautifully on screens of every size.",
    includes: [
      "Mobile-first HTML5 & CSS3",
      "Tailwind CSS styling",
      "Cross-browser compatibility",
    ],
  },
  {
    icon: "🛠️",
    title: "UI Systems & Styling",
    short: "Crafting structured design tokens, Tailwind configurations, and modular CSS.",
    includes: [
      "Tailwind & CSS modules",
      "Reusable UI components",
      "Theme & token management",
    ],
  },
  {
    icon: "⚙️",
    title: "Frontend Integration & Git",
    short: "Connecting API endpoints and managing clean version history with Git & GitHub.",
    includes: [
      "REST API integration",
      "Git version control",
      "GitHub collaboration & QA",
    ],
  },
];

function renderServices(targetId, withIncludes) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = SERVICES.map(
    (s) => `
    <div class="service-card">
      <div class="service-icon">${s.icon}</div>
      <h4>${s.title}</h4>
      <p>${s.short}</p>
      ${withIncludes ? `<ul class="includes">${s.includes.map((i) => `<li>${i}</li>`).join("")}</ul>` : ""}
    </div>
  `,
  ).join("");
}

// Shared tools data (skills)
const TOOLS = [
  { name: "HTML5", tag: "HTML", bg: "#e34f26" },
  { name: "CSS3", tag: "CSS", bg: "#2965f1" },
  { name: "JavaScript", tag: "JS", bg: "#f0db4f" },
  { name: "React.js", tag: "⚛", bg: "#21232a" },
  { name: "Next.js", tag: "N", bg: "#000000" },
  { name: "Tailwind CSS", tag: "TW", bg: "#38bdf8" },
  { name: "Git", tag: "Git", bg: "#f05032" },
  { name: "GitHub", tag: "GH", bg: "#24292e" },
  { name: "Responsive Web Design", tag: "RWD", bg: "#8b5cf6" },
];

function renderTools(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = TOOLS.map(
    (t) => `
    <div class="tool-item">
      <div class="tool-icon" style="background:${t.bg}">${t.tag}</div>
      <span class="name">${t.name}</span>
    </div>
  `,
  ).join("");
}

// Portfolio grid renderer (uses PROJECTS from projects-data.js)
function renderProjectGrid(targetId, filter) {
  const el = document.getElementById(targetId);
  if (!el || typeof PROJECTS === "undefined") return;
  const list =
    !filter || filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tag === filter);
  el.innerHTML = list
    .map(
      (p) => `
    <a href="project-detail.html?id=${p.id}" class="project-card" style="display:block;">
      <div class="project-thumb" style="background:${p.thumbColor}">
        <img src="images/${p.id}/thumb.jpg" alt="${p.title}" onerror="this.style.display='none'">
      </div>
      <div class="project-info">
        <div>
          <span class="cat">${p.cat}</span>
          <h5>${p.title.split("—")[0].trim()}</h5>
        </div>
        <div class="ext-link">↗</div>
      </div>
    </a>
  `,
    )
    .join("");
}

function initFilters(filtersId, gridId) {
  const filtersEl = document.getElementById(filtersId);
  if (!filtersEl) return;
  const filters = ["All", "Development", "Graphics"];
  filtersEl.innerHTML = filters
    .map(
      (f, i) => `
    <button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${f}">${f}</button>
  `,
    )
    .join("");
  renderProjectGrid(gridId, "All");
  filtersEl.addEventListener("click", (e) => {
    if (!e.target.classList.contains("filter-btn")) return;
    filtersEl
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    renderProjectGrid(gridId, e.target.dataset.filter);
  });
}

// FAQ accordion
function initFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    if (!q) return;
    q.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      document
        .querySelectorAll(".faq-item")
        .forEach((i) => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initMarquee();
});
