// 1. Project Data Array (Add new projects here without touching HTML)
const projects = [
  {
    id: 1,
    title: "Flash Flood Prediction System",
    category: "ai-ml",
    categoryLabel: "AI / ML",
    year: "2026",
    description:
      "Real-time hydrological risk forecasting model analyzing rainfall telemetry and terrain runoff for early disaster alerts.",
    tech: ["Python", "Scikit-Learn", "Exploratory Data Analysis", "REST API"],
    github: "https://github.com",
    demo: "https://netlify.app"
  },
  {
    id: 2,
    title: "Interactive 3D Developer Portfolio",
    category: "fullstack",
    categoryLabel: "Full Stack",
    year: "2026",
    description:
      "Mobile-first responsive portfolio engineered with dynamic JavaScript DOM rendering, category filtering, and 3D tilt physics.",
    tech: ["HTML5", "CSS3 Grid", "Vanilla JS", "3D Perspective"],
    github: "https://github.com",
    demo: "https://netlify.app"
  },
  {
    id: 3,
    title: "Cloud Task & Resource Scheduler",
    category: "cloud",
    categoryLabel: "Cloud & Java",
    year: "2026",
    description:
      "Distributed job queue simulator built in Java demonstrating load balancing and virtualized resource allocation.",
    tech: ["Java", "Cloud Architecture", "Multithreading", "Git"],
    github: "https://github.com",
    demo: "https://netlify.app"
  },
  {
    id: 4,
    title: "Smart Campus Event Portal",
    category: "fullstack",
    categoryLabel: "Full Stack",
    year: "2026",
    description:
      "Hackathon and symposium registration hub with instant search filtering, live schedule tracking, and responsive cards.",
    tech: ["JavaScript ES6+", "CSS3", "LocalStorage", "Netlify"],
    github: "https://github.com",
    demo: "https://netlify.app"
  }
];

// DOM Elements
const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// 2. Render Project Cards using .map()
function renderProjects(projectList) {
  projectsGrid.innerHTML = projectList
    .map(
      (project) => `
      <article class="project-card" data-tilt>
        <div class="card-glare"></div>
        <div>
          <div class="card-top">
            <span class="category-tag">${project.categoryLabel}</span>
            <span class="project-year">${project.year}</span>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
        </div>

        <div>
          <div class="tech-stack">
            ${project.tech.map((item) => `<span class="tech-badge">${item}</span>`).join("")}
          </div>
          <div class="card-links">
            <a href="${project.github}" target="_blank" rel="noreferrer" class="card-link">Source Code ↗</a>
            <a href="${project.demo}" target="_blank" rel="noreferrer" class="card-link">Live Demo ↗</a>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  // Attach 3D tilt physics to newly rendered cards
  init3DTilt();
}

// 3. Filter Logic + Active Button Highlight (Stretch Goal)
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update active button state
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selectedCategory = btn.getAttribute("data-category");

    const filteredProjects =
      selectedCategory === "all"
        ? projects
        : projects.filter((project) => project.category === selectedCategory);

    renderProjects(filteredProjects);
  });
});

// 4. Mobile Menu Toggle & Auto-Close on Link Click (Stretch Goal)
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");
  menuToggle.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 5. Interactive 3D Card Tilt & Glare Effect
function init3DTilt() {
  const cards = document.querySelectorAll("[data-tilt]");

  cards.forEach((card) => {
    const glare = card.querySelector(".card-glare");

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate rotation angles (max 10 deg)
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

      if (glare) {
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.18), transparent 65%)`;
      }
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
}

// Initial Render
renderProjects(projects);
