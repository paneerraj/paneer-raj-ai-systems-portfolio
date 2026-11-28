<div align="center">

# ⬡ M. PANEER RAJ
### Future-Tech 3D Spatial Developer Portfolio

**AI Engineer · Climate & Disaster Tech · Rural FinTech**

*Zero JavaScript. Pure CSS 3D. Built to be felt, not just read.*

![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-3D%20Spatial-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-0%20bytes-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Accessibility](https://img.shields.io/badge/A11y-WCAG%202.2%20AA-6D28D9?style=for-the-badge)
![SkillMe](https://img.shields.io/badge/SkillMe-Week%201%20Milestone-0EA5E9?style=for-the-badge)

[**Live Demo**](#) · [**Architecture**](docs/architecture.md) · [**Contact**](mailto:paneerraj.m@gmail.com)

</div>

---

## ✦ The Idea

Most portfolios are a list of links. This one is a **spatial interface**: a rotating holographic telemetry cube, glass layers floating over a neural grid, and project filtering that works with **no JavaScript at all**. Everything you see is HTML and CSS: fast, accessible, and impossible to break with a failed script.

> **Design thesis:** if a recruiter can understand my engineering taste in 10 seconds, the portfolio has done its job.

---

## ✦ Feature Highlights

| | Feature | What makes it different |
|---|---|---|
| 🧊 | **CSS 3D Telemetry Cube** | `preserve-3d` cube with six faces mapped to core AI domains, no Three.js, no canvas |
| 🔮 | **Glassmorphism Layers** | `backdrop-filter: blur(16px)` cards, blue → violet gradient edges, soft elevation on hover |
| 🎛️ | **Zero-JS Domain Filter** | Radio-tab switcher toggles *Climate & Disaster AI* vs *Rural FinTech AI* using `:checked` |
| ♿ | **Semantic Architecture** | Proper `header / nav / main / section / article / footer` landmarks, keyboard-friendly |
| 📱 | **Fluid Responsive Grid** | CSS Grid + Flexbox from 320 px phones to ultrawide displays |

---

## ✨ New Features

### 1. Aurora Gradient Engine
Animated gradient borders built with **`@property`** registered custom properties, so the angle actually interpolates. Cards glow with a slowly orbiting blue-violet-cyan aurora, with no JS and no images.

### 2. Scroll-Driven Storytelling
Sections reveal, parallax, and scale using **CSS scroll-driven animations** (`animation-timeline: view()`). The orbital rings tilt as you scroll, and a progress bar fills along the top using `scroll()`. A fallback keeps content fully visible in older browsers.

### 3. Theme Switcher: Night Grid ⇄ Daylight Lab
A pure-CSS toggle powered by `:has(#theme:checked)` re-skins the entire site by swapping design tokens. It respects `prefers-color-scheme` by default.

### 4. Magnetic 3D Tilt Cards
Project cards pivot in 3D on hover (`rotateX / rotateY` with `perspective`) and expose a hidden layer, a depth-stacked **"Impact Panel"** showing problem, approach, and outcome.

### 5. Live System Status HUD
A fixed, glass-styled HUD with blinking status indicators: `AVAILABLE FOR INTERNSHIPS`, current focus, and a CSS-counter-driven **project count**. It reads like a mission-control panel.

### 6. Interactive Skill Radar
An SVG + CSS radar chart (Spatial ML, Geo-AI, Data Pipelines, FinTech Modeling, UI Engineering) that animates on view and highlights on hover or keyboard focus.

### 7. Project Case-File Drawers
Each project expands via `<details>` / `<summary>` into a case file: **Problem → Data → Model → Impact → Stack**, with smooth `interpolate-size` height transitions. Fully keyboard accessible.

### 8. Cinematic Page Transitions
Smooth hand-offs between sections and views using the **View Transitions API** with a graceful no-transition fallback.

### 9. Adaptive Layout with Container Queries
Cards respond to their *own* width, not just the viewport, so the same component works in a hero, a sidebar, or a grid.

### 10. Motion & Print Intelligence
- `prefers-reduced-motion` disables rotation, parallax, and aurora, leaving a calm static layout.
- A dedicated `@media print` stylesheet produces a clean, one-page **recruiter-ready résumé** straight from the browser.

---

## 🚀 Featured Projects

### 🌦️ Hyper-Local Weather Forecast Downscaling Engine
**Domain:** Climate & Disaster AI
Spatial ML pipeline that converts **25 km coarse meteorological grids into 1 km Panchayat-level forecasts**, bringing village-scale weather intelligence to farmers and local authorities.

### 🏔️ HillGuard AI: Flash Flood Prediction for Hilly Regions
**Domain:** Climate & Disaster AI
Dashboard fusing **multi-source rainfall, satellite terrain, and watershed saturation** data to issue early emergency flood alerts where reaction time matters most.

### 💼 AI-Driven Hyper-Local Business Advisory & Financial Structuring Assistant
**Domain:** Rural FinTech AI
Assistant that helps rural micro-entrepreneurs **structure daily cashflows, optimize unit economics, and unlock formal MSME / Mudra credit**.

---

## 🧱 Architecture

```text
┌──────────────────────────────────────────────┐
│                  index.html                  │   Semantic landmarks, radio/checkbox state
├──────────────────────────────────────────────┤
│  tokens.css      →  colors, gradients, type  │   Single source of truth
│  base.css        →  reset, grid, sticky nav  │
│  3d-engine.css   →  stage, rings, cube       │   perspective + preserve-3d
│  components.css  →  glass cards, filters     │   :checked / :has() logic
│  responsive.css  →  breakpoints, containers  │
└──────────────────────────────────────────────┘
```

<details>
<summary><b>📁 Repository Structure</b></summary>

```text
.
├── index.html              # Semantic HTML5 single-page application
├── css/
│   ├── tokens.css          # Design tokens, gradients & typography variables
│   ├── base.css            # Resets, ambient cyber-grid & sticky navigation
│   ├── 3d-engine.css       # 3D stage, orbital rings & telemetry cube
│   ├── components.css      # Glass cards, progress bars & CSS-only filters
│   └── responsive.css      # Mobile, tablet & desktop breakpoints
└── docs/
    └── architecture.md     # UI/UX and system design documentation
```
</details>

---

## 🎨 Design System

| Token | Purpose | Value |
|---|---|---|
| `--accent-blue` | Primary glow | `#3B82F6` |
| `--accent-violet` | Secondary glow | `#8B5CF6` |
| `--accent-cyan` | Data highlights | `#22D3EE` |
| `--surface-glass` | Card fill | `rgba(255,255,255,0.06)` |
| `--blur` | Glass depth | `16px` |
| `--lift` | Hover elevation | `translateY(-4px)` |

**Principles:** depth over decoration · contrast first · motion with purpose · content never hidden behind effects.

---

## ⚙️ Getting Started

```bash
# 1. Clone
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>

# 2. Open directly, no build step, no dependencies
open index.html

# or serve locally
npx serve .
```

No bundler. No framework. No `node_modules`.

---

## 🌐 Browser Support

| Capability | Chrome / Edge | Safari | Firefox |
|---|---|---|---|
| 3D transforms, glassmorphism | ✅ | ✅ | ✅ |
| `:has()` theme switch | ✅ | ✅ | ✅ |
| Scroll-driven animations | ✅ | Fallback | Fallback |
| View Transitions | ✅ | Partial | Fallback |

Every advanced feature is **progressively enhanced**: unsupported browsers get a complete, static experience.

---

## 🎯 Quality Targets

- ⚡ Lighthouse **Performance 95+**, **Accessibility 100**, **Best Practices 100**, **SEO 100**
- 📦 Zero JavaScript, zero external runtime dependencies
- ⌨️ Full keyboard navigation with visible focus states
- 🎨 Contrast ratios meeting **WCAG 2.2 AA**

---

## 🗺️ Roadmap

- [x] Pure-CSS 3D cube and glass UI
- [x] Zero-JS project filtering
- [ ] Aurora gradient borders (`@property`)
- [ ] Scroll-driven storytelling
- [ ] Night / Daylight theme switch
- [ ] Skill radar chart
- [ ] Case-file project drawers
- [ ] Print-ready résumé mode
- [ ] Week 2: connect to a backend API for live project data

---

## 👤 Author

**M. Paneer Raj**
B.E. Computer Science and Engineering (2024–2028)
Dhanalakshmi Srinivasan College of Engineering and Technology, Mahabalipuram

📧 [paneerraj.m@gmail.com](mailto:paneerraj.m@gmail.com)

<div align="center">

*Built for the **SkillMe Full Stack Engineer Virtual Internship**, Week 1 Milestone.*

⬡ **Engineering AI for climate resilience and rural prosperity.** ⬡

</div>
