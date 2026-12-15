<div align="center">

# ⬡ M. PANEER RAJ
### Full Stack Interactive Developer Portfolio: Final Milestone

**AI Engineer · Climate & Disaster Tech · Rural FinTech**

*Live, accessible, API-connected. Everything from Weeks 1 to 3, shipped.*

![HTML5](https://img.shields.io/badge/HTML5-Semantic%20%2B%20ARIA-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Themes%20%26%203D-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub API](https://img.shields.io/badge/GitHub-REST%20API-181717?style=for-the-badge&logo=github&logoColor=white)
![Accessibility](https://img.shields.io/badge/A11y-WCAG%20AA-6D28D9?style=for-the-badge)
![Deployed](https://img.shields.io/badge/Deployed-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![SkillMe](https://img.shields.io/badge/SkillMe-Final%20Milestone-0EA5E9?style=for-the-badge)

[**🚀 Live Portfolio**](https://your-live-link.vercel.app) · [**Contact**](mailto:paneerraj.m@gmail.com)

</div>

---

## ✦ The Idea

Over four weeks this portfolio grew from a pure-CSS experiment into a **production-ready, deployed web application**.

It pulls my real work from the **GitHub REST API**, remembers your preferred theme, validates your messages in real time, and welcomes every visitor, including those who navigate by keyboard or screen reader, all wrapped in a 3D spatial interface.

> **Design thesis:** great engineering is fast, honest, and usable by everyone.

---

## 🌐 Live Demo

**👉 [your-live-link.vercel.app](https://your-live-link.vercel.app)**

---

## ✦ Feature Highlights

| | Feature | What makes it different |
|---|---|---|
| 🌐 | **Live GitHub Integration** | Public repos fetched and sorted dynamically, with skeleton loaders and error recovery |
| 🌗 | **Persistent Theme Switcher** | Dark / Light mode via CSS custom properties, remembered with `localStorage` |
| 📝 | **Accessible Form Validation** | Real-time and on-submit checks with clear, screen-reader-friendly errors |
| ♿ | **WCAG AA Accessibility** | Skip-to-content link, visible focus rings, AA contrast, live status announcements |
| 🧊 | **3D Spatial Project Cards** | Cursor-tracking tilt depth with a moving light glare |

---

## ✨ How It Works

### 1. Live Repositories with Resilient States
Repos load through `fetch()` and `async/await`, sorted by stars and recent activity. While waiting, **skeleton cards** hold the layout. If the request fails, a friendly error offers a one-click retry.

### 2. Theme That Remembers You
A class on `<body>` swaps the design tokens, and the choice is saved in `localStorage` so the site greets you the way you left it.

### 3. Forms That Help, Not Hinder
Built on the browser's **Constraint Validation API**:
- ✅ Real-time feedback as you type, plus full validation on submit
- ✅ Invalid fields marked with `aria-invalid="true"` and linked error text
- ✅ Success and failure messages announced through `aria-live="polite"`

### 4. Accessible by Design
- ⌨️ **Skip-to-content** link for keyboard users
- 🎯 **Visible focus rings** on every interactive element
- 🎨 **WCAG AA contrast** in both themes
- 🏷️ Semantic landmarks plus ARIA only where native HTML falls short

### 5. 3D Depth Physics
CSS `perspective` combined with JavaScript cursor tracking tilts each card toward your pointer while a light glare follows.

---

## 🧱 Architecture

```text
┌──────────────────────────────────────────────┐
│                  index.html                  │   Semantic + ARIA
├──────────────────────────────────────────────┤
│  style.css   →  tokens, themes, 3D, focus    │   Custom properties
│  script.js   →  API, theme, validation, tilt │   ES6+ modules of logic
└──────────────────────────────────────────────┘
                      ↕
            GitHub REST API (public)
                      ↓
              Deployed on Vercel
```

<details>
<summary><b>📁 Repository Structure</b></summary>

```text
.
├── index.html     # Semantic HTML5 + ARIA structure
├── style.css      # Theme tokens, skeletons, focus styles, 3D transforms
└── script.js      # GitHub API, theme, form validation, tilt physics
```
</details>

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Structure** | HTML5 (Semantic & ARIA) |
| **Styling** | CSS3 (Grid, Custom Properties, 3D Transforms) |
| **Logic** | JavaScript (ES6+, Fetch API, Constraint Validation) |
| **Data** | GitHub REST API |
| **Hosting** | Vercel |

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

---

## 🔄 The Four-Week Journey

| | Week 1 | Week 2 | Week 3 | Final |
|---|---|---|---|---|
| **Focus** | Pure CSS 3D | Dynamic data | Live API | Polish & access |
| **JavaScript** | 0 bytes | Local array | GitHub API | API + forms |
| **Theming** | Single | Single | Dark / Light | Dark / Light |
| **Accessibility** | Semantic HTML | Responsive | Loading & errors | WCAG AA |
| **Status** | Local | Local | Local | 🚀 Live |

---

## 🎯 Quality Targets

- ⌨️ Full keyboard navigation with visible focus states
- 🎨 Contrast ratios meeting **WCAG AA** in both themes
- 🛟 Every async state handled: loading, success, error
- 📱 Mobile-first and responsive from 320px up
- 📦 No frameworks, no runtime dependencies

---

## 🗺️ Roadmap

- [x] Pure-CSS 3D foundation (Week 1)
- [x] Dynamic rendering and filtering (Week 2)
- [x] GitHub API and theme switcher (Week 3)
- [x] Accessible form validation and WCAG AA pass
- [x] Live deployment
- [ ] Backend endpoint to receive contact form messages
- [ ] Response caching to stay under GitHub rate limits

---

## 👤 Author

**M. Paneer Raj**
B.E. Computer Science and Engineering (2024–2028)
Dhanalakshmi Srinivasan College of Engineering and Technology, Mahabalipuram

📧 [paneerraj.m@gmail.com](mailto:paneerraj.m@gmail.com)

<div align="center">

*Built for the **SkillMe Full Stack Engineer Virtual Internship**, Final Milestone.*

⬡ **Engineering AI for climate resilience and rural prosperity.** ⬡

</div>