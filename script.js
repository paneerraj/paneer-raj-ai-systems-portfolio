// ==========================================
// 1. CONFIGURATION
// ==========================================
const GITHUB_USERNAME = https://"github.com/paneerraj"; // <-- Replace with your exact GitHub username
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;

// Optional Stretch Goal: Paste your Formspree URL (e.g., "https://formspree.io/f/xxxxxxx") or leave empty ""
const FORMSPREE_ENDPOINT = "";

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

// Form Elements
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

let allRepos = [];

if (githubProfileLink) {
  githubProfileLink.href = `https://github.com/${GITHUB_USERNAME}`;
}

// ==========================================
// 2. DARK / LIGHT MODE TOGGLE + localStorage
// ==========================================
function initTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  const isLight = savedTheme === "light";
  document.body.classList.toggle("light-mode", isLight);
  themeIcon.textContent = isLight ? "🌙" : "☀️";
  themeLabel.textContent = isLight ? "Dark" : "Light";
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-mode");
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  themeIcon.textContent = isLight ? "🌙" : "☀️";
  themeLabel.textContent = isLight ? "Dark" : "Light";
});

// ==========================================
// 3. GITHUB API FETCH + SKELETON & ERROR HANDLING
// ==========================================
function showLoadingSkeletons(count = 6) {
  statusContainer.textContent = "Loading repositories from GitHub...";
  projectsGrid.innerHTML = Array.from({ length: count })
    .map(
      () => `
      <div class="skeleton-card" aria-hidden="true">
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
      <button type="button" onclick="fetchRepositories()">Retry Connection</button>
    </div>
  `;
}

async function fetchRepositories() {
  showLoadingSkeletons();

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? `GitHub user "${GITHUB_USERNAME}" not found. Update GITHUB_USERNAME in script.js.`
          : `GitHub API returned status ${response.status}`
      );
    }

    const data = await response.json();

    allRepos = data
      .filter((repo) => !repo.fork)
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at) - new Date(a.updated_at);
      });

    if (allRepos.length === 0) {
      statusContainer.textContent = `No public repositories found for ${GITHUB_USERNAME}.`;
      projectsGrid.innerHTML = "";
      return;
    }

    populateLanguageDropdown(allRepos);
    renderRepositories(allRepos);
  } catch (error) {
    showErrorState(error.message);
  }
}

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

function renderRepositories(repos) {
  statusContainer.textContent = "";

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
          <div class="card-glare" aria-hidden="true"></div>
          <div>
            <div class="card-top">
              <span class="lang-tag">${language}</span>
              <div class="repo-stats">
                <span aria-label="${repo.stargazers_count} stars">★ ${repo.stargazers_count}</span>
                <span aria-label="${repo.forks_count} forks">⑂ ${repo.forks_count}</span>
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
// 4. CLIENT-SIDE ACCESSIBLE FORM VALIDATION
// ==========================================
function setFieldError(inputEl, errorId, message) {
  const errorEl = document.getElementById(errorId);
  errorEl.textContent = message;
  inputEl.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateName() {
  const value = nameInput.value.trim();
  if (!value) {
    setFieldError(nameInput, "name-error", "Please enter your full name.");
    return false;
  }
  if (value.length < 2) {
    setFieldError(nameInput, "name-error", "Name must be at least 2 characters.");
    return false;
  }
  setFieldError(nameInput, "name-error", "");
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!value) {
    setFieldError(emailInput, "email-error", "Please enter your email address.");
    return false;
  }
  if (!emailRegex.test(value)) {
    setFieldError(emailInput, "email-error", "Please enter a valid email address (e.g., name@domain.com).");
    return false;
  }
  setFieldError(emailInput, "email-error", "");
  return true;
}

function validateSubject() {
  if (!subjectInput.value) {
    setFieldError(subjectInput, "subject-error", "Please select a message topic.");
    return false;
  }
  setFieldError(subjectInput, "subject-error", "");
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (!value) {
    setFieldError(messageInput, "message-error", "Please enter your message.");
    return false;
  }
  if (value.length < 15) {
    setFieldError(messageInput, "message-error", "Message should be at least 15 characters long.");
    return false;
  }
  setFieldError(messageInput, "message-error", "");
  return true;
}

// Real-time validation on blur/input
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
subjectInput.addEventListener("change", validateSubject);
messageInput.addEventListener("blur", validateMessage);

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  formStatus.className = "form-status";
  formStatus.textContent = "";

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isSubjectValid = validateSubject();
  const isMessageValid = validateMessage();

  if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
    formStatus.className = "form-status error";
    formStatus.textContent = "Please fix the highlighted errors above before submitting.";

    // Move focus to the first invalid field for keyboard/screen reader accessibility
    const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  try {
    if (FORMSPREE_ENDPOINT) {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          subject: subjectInput.value,
          message: messageInput.value.trim()
        })
      });

      if (!response.ok) {
        throw new Error("Form service returned an error. Please try again.");
      }
    }

    formStatus.className = "form-status success";
    formStatus.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been validated and sent.`;
    contactForm.reset();
    [nameInput, emailInput, subjectInput, messageInput].forEach((el) =>
      el.setAttribute("aria-invalid", "false")
    );
  } catch (err) {
    formStatus.className = "form-status error";
    formStatus.textContent = err.message;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message ↗";
  }
});

// ==========================================
// 5. MOBILE MENU TOGGLE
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

// Initialize
initTheme();
fetchRepositories();
