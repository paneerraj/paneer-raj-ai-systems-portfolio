<div align="center">

# ⬡ M. PANEER RAJ
### Interactive 3D Developer Portfolio: Week 2

**AI Engineer · Climate & Disaster Tech · Rural FinTech**

*Same spatial design. Now it thinks, filters, and reacts to you.*

![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-3D%20Transforms-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Mobile--First-768px%20%7C%201024px-6D28D9?style=for-the-badge)
![SkillMe](https://img.shields.io/badge/SkillMe-Week%202%20Milestone-0EA5E9?style=for-the-badge)

[**Live Demo**](#) · [**Week 1 Project**](#) · [**Contact**](mailto:paneerraj.m@gmail.com)

</div>

---

## ✦ The Idea

Week 1 proved a portfolio could be built with **zero JavaScript**. Week 2 asks the next question: *what changes when logic joins the design?*

The answer is a **mobile-first, data-driven portfolio**: projects render themselves from a JavaScript array, filters respond instantly, and every card tilts in 3D toward your cursor with a moving light glare.

> **Design thesis:** a portfolio should be easy to update, fast to scan, and fun to touch.

---

## ✦ Feature Highlights

| | Feature | What makes it different |
|---|---|---|
| 📱 | **Mobile-First Responsive** | Progressive `min-width` breakpoints at `768px` and `1024px`, built for phones first |
| 🍔 | **Animated Hamburger Menu** | Smooth open/close animation that auto-closes when you navigate |
| ⚡ | **Dynamic Project Rendering** | Cards generated from a structured array using `.filter()` and `.map()` |
| 🎯 | **Instant Category Filtering** | `All`, `Full Stack`, `AI / ML`, `Cloud & Java` with active-state highlighting |
| 🧊 | **3D Tilt & Depth Physics** | `perspective` + `preserve-3d` tilt with cursor-tracking light glare |

---

## ✨ How It Works

### 1. Data-Driven Cards
Every project lives in one JavaScript array. Add an object, and a new card appears with no HTML edits.

```js
const projects = [
  { title: "HillGuard AI", category: "AI / ML", stack: ["Python", "GeoData"] },
  // add a project here → it renders automatically
];
```

### 2. Filter Engine
Clicking a category runs `.filter()` on the array, re-renders with `.map()`, and highlights the active button. No page reloads.

### 3. 3D Tilt Engine
A `mousemove` listener converts cursor position into `rotateX` / `rotateY` values and moves a radial-gradient glare across the card surface. On leave, the card eases back to rest.

### 4. Smart Navigation
The hamburger menu animates into a close icon, and tapping any link closes the menu automatically.

---

## 🧱 Architecture

```text
┌──────────────────────────────────────────────┐
│                  index.html                  │   Semantic landmarks
├──────────────────────────────────────────────┤
│  style.css   →  tokens, grid, 3D transforms  │   Mobile-first breakpoints
│  script.js   →  data, filter, tilt, menu     │   Vanilla ES6+
└──────────────────────────────────────────────┘
```

<details>
<summary><b>📁 Repository Structure</b></summary>

```text
.
├── index.html     # Semantic HTML5 structure
├── style.css      # Custom properties, Flexbox/Grid, 3D transforms
└── script.js      # Project data, filtering, tilt physics, menu logic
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

**Principles:** mobile first · depth over decoration · motion with purpose · content never hidden behind effects.

---

## ⚙️ Getting Started

```bash
# 1. Clone
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>

# 2. Open directly, no build step
open index.html

# or serve locally
npx serve .
```

No bundler. No framework. No `node_modules`.

---

## 🔄 Week 1 → Week 2

| | Week 1 | Week 2 |
|---|---|---|
| **JavaScript** | 0 bytes | Vanilla ES6+ |
| **Filtering** | CSS `:checked` tabs | `.filter()` + `.map()` |
| **Content** | Hard-coded HTML | Rendered from data |
| **3D Effects** | Rotating cube | Cursor-tracking tilt + glare |
| **Navigation** | Sticky nav | Animated hamburger menu |

---

## 🎯 Quality Targets

- 📱 Fully usable from 320px phones to wide desktops
- ⌨️ Keyboard-friendly navigation with visible focus states
- ⚡ No frameworks, no external runtime dependencies
- 🎨 Readable contrast across all card states

---

## 🗺️ Roadmap

- [x] Mobile-first responsive layout
- [x] Dynamic project rendering
- [x] Category filtering
- [x] 3D tilt with light glare
- [ ] Search bar for projects
- [ ] `prefers-reduced-motion` support for tilt
- [ ] Connect to a backend API for live project data

---

## 👤 Author

**M. Paneer Raj**
B.E. Computer Science and Engineering (2024–2028)
Dhanalakshmi Srinivasan College of Engineering and Technology, Mahabalipuram

📧 [paneerraj.m@gmail.com](mailto:paneerraj.m@gmail.com)

<div align="center">

*Built for the **SkillMe Full Stack Engineer Virtual Internship**, Week 2 Milestone.*

⬡ **Engineering AI for climate resilience and rural prosperity.** ⬡

</div>
