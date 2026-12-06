// ==========================================
// 1. CONFIGURATION (Un GitHub Username Podu)
// ==========================================
const GITHUB_USERNAME = "UN_GITHUB_USERNAME"; // <--- Inge un exact GitHub username-a maathu

// ==========================================
// 2. BACKUP PROJECTS (API Fail Aanaalum Site Blank Aagathu)
// ==========================================
const FALLBACK_REPOS = [
  {
    name: "Flash-Flood-Prediction-System",
    description: "AI/ML disaster management & real-time flood forecasting system built for Smart India Hackathon.",
    language: "Python",
    html_url: `https://github.com/${GITHUB_USERNAME}/Flash-Flood-Prediction-System`,
    stargazers_count: 12,
    forks_count: 4
  },
  {
    name: "Applied-AI-Systems-Portfolio",
    description: "Responsive developer portfolio featuring dynamic GitHub REST API integration and 3D spatial cards.",
    language: "JavaScript",
    html_url: `https://github.com/${GITHUB_USERNAME}`,
    stargazers_count: 8,
    forks_count: 2
  },
  {
    name: "Cloud-Scalable-Web-App",
    description: "Full-stack web application deployed on cloud infrastructure with RESTful backend services.",
    language: "Java",
    html_url: `https://github.com/${GITHUB_USERNAME}`,
    stargazers_count: 6,
    forks_count: 1
  }
];

let allRepos = [];

// ==========================================
// 3. DOM ELEMENTS (Un HTML ID/Class-ku Match Aagum)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Un HTML-la irukura container & select dropdown-a auto-detect pannum
  const languageSelect = document.querySelector("select");
  const repoSection = languageSelect ? languageSelect.closest("section") || languageSelect.parentElement : document.body;

  // Cards render aaga dedicated grid container illana automatic-ah create pannidum
  let repoGrid = document.getElementById("repo-grid") || document.querySelector(".repo-grid, .repos-container, .projects-grid");
  
  if (!repoGrid) {
    repoGrid = document.createElement("div");
    repoGrid.id = "repo-grid";
    repoGrid.style.cssText = `
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-top: 24px;
      width: 100%;
      opacity: 1;
      visibility: visible;
    `;
    if (languageSelect && languageSelect.parentElement) {
      languageSelect.parentElement.insertAdjacentElement("afterend", repoGrid);
    } else {
      repoSection.appendChild(repoGrid);
    }
  }

  // Dropdown change event
  if (languageSelect) {
    languageSelect.addEventListener("change", (e) => {
      const selectedLang = e.target.value;
      filterAndRenderRepos(selectedLang, repoGrid);
    });
  }

  // Initial fetch call
  loadRepositories(repoGrid, languageSelect);
});

// ==========================================
// 4. FETCH REPOSITORIES WITH ERROR HANDLING
// ==========================================
async function loadRepositories(container, selectElement) {
  container.innerHTML = `<p style="color: #94a3b8; text-align: center; grid-column: 1/-1;">Loading repositories...</p>`;

  try {
    if (!GITHUB_USERNAME || GITHUB_USERNAME === "UN_GITHUB_USERNAME") {
      throw new Error("Username not configured yet, loading fallback projects.");
    }

    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`, {
      headers: { Accept: "application/vnd.github.v3+json" }
    });

    if (!response.ok) {
      throw new Error(`GitHub API Error: ${response.status}`);
    }

    const data = await response.json();

    // Forked repos-a filter pannitu original public repos mattum edukurom
    const validRepos = Array.isArray(data) ? data.filter(repo => !repo.fork) : [];

    allRepos = validRepos.length > 0 ? validRepos : FALLBACK_REPOS;
  } catch (error) {
    console.warn("Using fallback repositories:", error.message);
    allRepos = FALLBACK_REPOS;
  }

  populateLanguageDropdown(allRepos, selectElement);
  renderRepoCards(allRepos, container);
}

// ==========================================
// 5. POPULATE LANGUAGE FILTER DROPDOWN
// ==========================================
function populateLanguageDropdown(repos, selectElement) {
  if (!selectElement) return;

  const languages = new Set(["All Languages"]);
  repos.forEach(repo => {
    if (repo.language) {
      languages.add(repo.language);
    }
  });

  selectElement.innerHTML = "";
  languages.forEach(lang => {
    const option = document.createElement("option");
    option.value = lang === "All Languages" ? "all" : lang;
    option.textContent = lang;
    selectElement.appendChild(option);
  });
}

// ==========================================
// 6. FILTER & RENDER 3D SPATIAL CARDS
// ==========================================
function filterAndRenderRepos(selectedLang, container) {
  if (!selectedLang || selectedLang.toLowerCase() === "all" || selectedLang === "All Languages") {
    renderRepoCards(allRepos, container);
    return;
  }

  const filtered = allRepos.filter(
    repo => repo.language && repo.language.toLowerCase() === selectedLang.toLowerCase()
  );
  renderRepoCards(filtered, container);
}

function renderRepoCards(repos, container) {
  container.innerHTML = "";

  if (!repos || repos.length === 0) {
    container.innerHTML = `<p style="color: #94a3b8; text-align: center; grid-column: 1/-1;">No repositories found for this language.</p>`;
    return;
  }

  repos.forEach(repo => {
    const card = document.createElement("div");
    card.className = "repo-card";
    card.style.cssText = `
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(56, 189, 248, 0.25);
      border-radius: 14px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
      opacity: 1;
      transform-style: preserve-3d;
    `;

    // 3D Tilt Hover Effect
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * -10;
      const rotateY = ((x - rect.width / 2) / rect.width) * 10;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      card.style.borderColor = "rgba(56, 189, 248, 0.7)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
      card.style.borderColor = "rgba(56, 189, 248, 0.25)";
    });

    const langBadge = repo.language
      ? `<span style="font-size: 12px; padding: 4px 10px; border-radius: 999px; background: rgba(56, 189, 248, 0.15); color: #38bdf8; font-weight: 500;">${repo.language}</span>`
      : "";

    card.innerHTML = `
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px;">
          <h3 style="margin: 0; font-size: 17px; color: #f8fafc; word-break: break-word;">${repo.name}</h3>
          ${langBadge}
        </div>
        <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.5; color: #94a3b8;">
          ${repo.description || "Open-source software engineering repository."}
        </p>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 12px; border-top: 1px solid rgba(148, 163, 184, 0.15);">
        <span style="font-size: 13px; color: #cbd5e1;">★ ${repo.stargazers_count || 0} &nbsp; ⑂ ${repo.forks_count || 0}</span>
        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" style="font-size: 13px; font-weight: 600; color: #38bdf8; text-decoration: none;">
          View Code →
        </a>
      </div>
    `;

    container.appendChild(card);
  });
}
