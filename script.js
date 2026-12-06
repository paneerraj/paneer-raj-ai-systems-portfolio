// ==========================================
// 1. CONFIGURATION (Replace with your exact GitHub username)
// ==========================================
const GITHUB_USERNAME = https://"github.com/paneerraj"; // <-- Change to your exact GitHub username
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;

// DOM Elements
const projectsGrid = document.getElementById("projects-grid");
const statusContainer = document.getElementById("status-container");
const languageFilter = document.getElementById("language-filter");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const githubProfileLink = document.getElementById("github-profile-link");

let allRepos = [];

// Update Footer GitHub Profile Link
if (githubProfileLink) {
  githubProfileLink.href = `https://github.com/${GITHUB_USERNAME}`;
}

// ==========================================
// 2. DARK / LIGHT MODE TOGGLE + localStorage
// ==========================================
function initTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeIcon.textContent = "🌙";
    themeLabel.textContent = "Dark";
  } else {
    document.body.classList.remove("light-mode");
    themeIcon.textContent = "☀️";
    themeLabel.textContent = "Light";
  }
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-mode");
  if (isLight) {
    localStorage.setItem("portfolio-theme", "light");
    themeIcon.textContent = "🌙";
    themeLabel.textContent = "Dark";
  } else {
    localStorage.setItem("portfolio-theme", "dark");
    themeIcon.textContent = "☀️";
    themeLabel.textContent = "Light";
  }
});

// ==========================================
// 3. LOADING SKELETON & ERROR HANDLING
// ==========================================
function showLoadingSkeletons(count = 6) {
  statusContainer.innerHTML = "";
  projectsGrid.innerHTML = Array.from({ length: count })
    .map(
      () => `
      <div class="skeleton-card">
        <div class="skeleton-line short"></div>
        <div class="skeleton-line title"></div>
        <div class="skeleton-line long"></div>
        <div class="skeleton-line long"></div>
      </div>
    `
    )
    .join("");
}

function showErrorState(message) {
  projectsGrid.innerHTML = "";
  statusContainer.innerHTML = `
    <div class="error-box">
      <p><strong>Unable to load GitHub repositories:</strong> ${message}</p>
      <button onclick="fetchRepositories()">Retry Connection</button>
    </div>
  `;
}

// ==========================================
// 4. FETCH & SORT GITHUB REPOSITORIES (async/await)
// ==========================================
async function fetchRepositories() {
  showLoadingSkeletons();

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? `GitHub user "${GITHUB_USERNAME}" not found. Check username in script.js.`
          : `GitHub API returned status ${response.status}`
      );
    }

    const data = await response.json();

    // Filter out forked repos (optional) & sort by stars first, then latest update
    allRepos = data
      .filter((repo) => !repo.fork)
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at) - new Date(a.updated_at);
      });

    if (allRepos.length === 0) {
      statusContainer.innerHTML = `<p class="subtitle">No public repositories found for ${GITHUB_USERNAME}.</p>`;
      projectsGrid.innerHTML = "";
      return;
    }

    populateLanguageDropdown(allRepos);
    renderRepositories(allRepos);
  } catch (error) {
    showErrorState(error.message);
  }
}

// ==========================================
// 5. STRETCH GOAL: DYNAMIC LANGUAGE FILTER DROPDOWN
// ==========================================
function populateLanguageDropdown(repos) {
  const uniqueLanguages = [
    ...new Set(repos.map((repo) => repo.language).filter(Boolean))
  ].sort();

  languageFilter.innerHTML = `<option value="all">All Languages (${repos.length})</option>`;

  uniqueLanguages.forEach((lang) => {
    const count = repos.filter((r) => r.language === lang).length;
    const option = document.createElement("option");
    option.value = lang;
    option.textContent = `${lang} (${count})`;
    languageFilter.appendChild(option);
  });
}

languageFilter.addEventListener("change", (e) => {
  const selectedLang = e.target.value;
  const filtered =
    selectedLang === "all"
      ? allRepos
      : allRepos.filter((repo) => repo.language === selectedLang);

  renderRepositories(filtered);
});

// ==========================================
// 6. RENDER REPO CARDS + 3D TILT PHYSICS
// ==========================================
function renderRepositories(repos) {
  statusContainer.innerHTML = "";

  projectsGrid.innerHTML = repos
    .map((repo) => {
      const language = repo.language || "Markdown / Docs";
      const description =
        repo.description || "Open-source project repository hosted on GitHub.";
      const updatedDate = new Date(repo.updated_at).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric"
      });

      const liveDemoLink =
        repo.homepage && repo.homepage.trim() !== ""
          ? `<a href="${repo.homepage}" target="_blank" rel="noreferrer" class="card-link">Live Site ↗</a>`
          : "";

      return `
        <article class="project-card" data-tilt>
          <div class="card-glare"></div>
          <div>
            <div class="card-top">
              <span class="lang-tag">${language}</span>
              <div class="repo-stats">
                <span>★ ${repo.stargazers_count}</span>
                <span>⑂ ${repo.forks_count}</span>
              </div>
            </div>
            <h3 class="project-title">${repo.name}</h3>
            <p class="project-desc">${description}</p>
          </div>

          <div>
            <div class="card-meta">Updated: ${updatedDate}</div>
            <div class="card-links">
              <a href="${repo.html_url}" target="_blank" rel="noreferrer" class="card-link">GitHub Repo ↗</a>
              ${liveDemoLink}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  init3DTilt();
}

function init3DTilt() {
  const cards = document.querySelectorAll("[data-tilt]");

  cards.forEach((card) => {
    const glare = card.querySelector(".card-glare");

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -9;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 9;

      card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

      if (glare) {
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, var(--glare-color), transparent 65%)`;
      }
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
}

// ==========================================
// 7. MOBILE MENU TOGGLE
// ==========================================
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

// Initialize App
initTheme();
fetchRepositories();
