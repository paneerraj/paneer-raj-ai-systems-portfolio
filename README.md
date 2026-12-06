<div align="center">

# ⬡ M. PANEER RAJ
### Live GitHub Portfolio & Theme Switcher: Week 3

**AI Engineer · Climate & Disaster Tech · Rural FinTech**

*A portfolio that updates itself every time you push code.*

![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Themes%20%26%203D-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Async%2FAwait-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub API](https://img.shields.io/badge/GitHub-REST%20API-181717?style=for-the-badge&logo=github&logoColor=white)
![SkillMe](https://img.shields.io/badge/SkillMe-Week%203%20Milestone-0EA5E9?style=for-the-badge)

[**Live Demo**](#) · [**Week 1**](#) · [**Week 2**](#) · [**Contact**](mailto:paneerraj.m@gmail.com)

</div>

---

## ✦ The Idea

Weeks 1 and 2 showed my projects. Week 3 **pulls them straight from GitHub**.

Every repository card is fetched live from the **GitHub REST API**, sorted by stars and recent activity, and wrapped in a 3D spatial interface with a theme that remembers you. Push a new repo, refresh the page, and it appears. No manual edits.

> **Design thesis:** a portfolio should be a living window into real work, not a static copy of it.

---

## ✦ Feature Highlights

| | Feature | What makes it different |
|---|---|---|
| 🌐 | **Live GitHub Integration** | Public repos fetched with `fetch()` and `async/await`, sorted by stars and latest activity |
| ⏳ | **Skeleton Loading States** | Animated placeholders while data loads, so the layout never jumps |
| 🛟 | **Graceful Error Handling** | Friendly error message with a **Retry** button if the request fails |
| 🌗 | **Persistent Dark / Light Mode** | CSS custom properties toggled by a `<body>` class, saved in `localStorage` |
| 🧬 | **Dynamic Language Filter** | Languages extracted from fetched repos to build a live dropdown *(stretch goal)* |
| 🧊 | **3D Tilt Depth Physics** | CSS `perspective` plus JavaScript cursor-tracking tilt |

---

## ✨ How It Works

### 1. Fetch, Sort, Render
```js
async function loadRepos() {
  try {
    showSkeletons();
    const res = await fetch("https://api.github.com/users/<username>/repos");
    if (!res.ok) throw new Error(`GitHub API: ${res.status}`);
    const repos = await res.json();
    renderRepos(sortByStarsThenActivity(repos));
  } catch (err) {
    showError(err, loadRepos); // retry-ready
  }
}
```

### 2. Three UI States, Always Handled
**Loading** → skeleton cards · **Success** → repo grid · **Error** → message with retry. The visitor is never left staring at a blank screen.

### 3. Theme That Remembers You
A single class on `<body>` swaps the design tokens. The choice is written to `localStorage` and restored on the next visit before the page paints, so there is no flash of the wrong theme.

### 4. Languages Discovered, Not Hard-Coded
The filter dropdown is built by collecting the unique `language` values from the fetched repositories. Start coding in a new language, and it shows up on its own.

---

## 🧱 Architecture

```text
┌──────────────────────────────────────────────┐
│                  index.html                  │   Semantic landmarks
├──────────────────────────────────────────────┤
│  style.css   →  tokens, themes, 3D, skeleton │   Dark / Light variables
│  script.js   →  API, states, filter, theme   │   async/await + localStorage
└──────────────────────────────────────────────┘
                      ↕
            GitHub REST API (public)
```

<details>
<summary><b>📁 Repository Structure</b></summary>

```text
.
├── index.html     # Semantic HTML5 structure
├── style.css      # Theme tokens, skeleton loaders, 3D transforms
└── script.js      # API calls, UI states, language filter, theme logic
```
</details>

---

## ⚙️ Getting Started

```bash
# 1. Clone
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>

# 2. Set your GitHub username in script.js
const USERNAME = "<your-username>";

# 3. Open directly, no build step
open index.html
```

> ℹ️ Unauthenticated GitHub API requests are rate-limited (60 per hour per IP). If you hit the limit, the error state with retry kicks in.

---

## 🔄 Weekly Evolution

| | Week 1 | Week 2 | Week 3 |
|---|---|---|---|
| **JavaScript** | 0 bytes | Local data array | Live GitHub API |
| **Content** | Hard-coded HTML | Rendered from array | Fetched on demand |
| **Filtering** | CSS `:checked` | Category buttons | Auto-built language dropdown |
| **Theming** | Single theme | Single theme | Persistent Dark / Light |
| **Resilience** | Static | Static | Loading + error + retry |

---

## 🎯 Quality Targets

- ⚡ No frameworks, no external runtime dependencies
- 🛟 Every async state (loading, success, error) handled
- 📱 Mobile-first layout, usable from 320px up
- 🎨 Readable contrast in both themes

---

## 🗺️ Roadmap

- [x] GitHub REST API integration
- [x] Skeleton loading and error retry
- [x] Persistent dark / light mode
- [x] Dynamic language filter
- [x] 3D tilt cards
- [ ] Search bar for repositories
- [ ] Cache API responses to avoid rate limits
- [ ] `prefers-color-scheme` as the default theme

---

## 👤 Author

**M. Paneer Raj**
B.E. Computer Science and Engineering (2024–2028)
Dhanalakshmi Srinivasan College of Engineering and Technology, Mahabalipuram

📧 [paneerraj.m@gmail.com](mailto:paneerraj.m@gmail.com)

<div align="center">

*Built for the **SkillMe Full Stack Engineer Virtual Internship**, Week 3 Milestone.*

⬡ **Engineering AI for climate resilience and rural prosperity.** ⬡

</div>