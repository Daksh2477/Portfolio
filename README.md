# Daksh Parmar — Developer Portfolio

[![Live Site](https://img.shields.io/badge/Live%20Site-daksh2477.github.io%2FPortfolio-0f766e?style=for-the-badge)](https://daksh2477.github.io/Portfolio/)
[![GitHub Pages](https://img.shields.io/badge/Deployed%20on-GitHub%20Pages-0f172a?style=for-the-badge&logo=github)](https://github.com/Daksh2477/Portfolio)
[![Stack](https://img.shields.io/badge/HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-Zero--Build-2dd4bf?style=for-the-badge)](#tech-stack)

Personal developer portfolio for **Daksh Dilipkumar Parmar** — B.E. Computer Science Engineering (Data Science) student at **NEW L.J. Institute of Engineering and Technology (NEWLJIET)**, Ahmedabad.

Built from scratch as a clean, fast, zero-build static site deployed directly via GitHub Pages.

> **Live Website:** [https://daksh2477.github.io/Portfolio/](https://daksh2477.github.io/Portfolio/)

---

## Highlights & Features

- **Editorial Light & Dark Design System** — Custom CSS design tokens with `prefers-color-scheme` detection, persistent `localStorage` theme toggle, and zero flash of incorrect theme on load.
- **Verified Project Showcase** — Filterable catalog (`All`, `Data Science & ML`, `Full-Stack`, `Hackathon`) highlighting real shipped repositories and academic builds with genuine dashboard screenshots and custom SVG architecture diagrams.
- **Accessible Case-Study Modal** — Keyboard-friendly detail viewer (`Escape` to close, focus restoration, backdrop dismissal) featuring problem context, engineering approach, headline metrics, and screenshot switcher.
- **Real Downloadable Resume** — Bundled, print-ready PDF resume at `assets/Daksh_Parmar_Resume.pdf`.
- **Responsive & Accessible** — Mobile navigation drawer, skip link, semantic landmarks, scroll progress bar, active section spy, `prefers-reduced-motion` support, and clean print styles.
- **Direct Contact Workflow** — One-click email copy with status toast plus a transparent `mailto:` draft composer (no fake form submissions).

---

## Featured Projects Shown

| Project | Focus | Links |
| :--- | :--- | :--- |
| **Student Performance Analytics** | Reproducible notebooks, hypothesis testing, leakage-free Scikit-learn pipelines & 11-section Streamlit dashboard | [GitHub](https://github.com/Daksh2477/Student-Performance-Analytics) |
| **RunTimeZero (AlgaCarbon)** | HackOut'26 (DA-IICT Gandhinagar) algae carbon-sequestration verification & anomaly monitoring | [GitHub](https://github.com/Daksh2477/RunTimeZero) · [Live Demo](https://algacarbon.itzzsuperrr.me) |
| **CineMatch** | Full-stack movie discovery & TF-IDF cosine-similarity recommendation platform (React + Django REST) | [GitHub](https://github.com/Daksh2477/CineMatch) |
| **Event Payment Registration System** | Node.js / Express.js REST API routing with Razorpay checkout & payment verification | Academic / Event Build |
| **Personal Developer Portfolio** | Zero-build semantic HTML, CSS custom properties, vanilla JS & GitHub Pages | [Source](https://github.com/Daksh2477/Portfolio) |

---

## Tech Stack

| Layer | Choice |
| :--- | :--- |
| Markup | Semantic HTML5, Open Graph metadata, canonical URL, inline SVG icons |
| Styling | Vanilla CSS3 with custom properties (light & dark themes), CSS Grid & Flexbox |
| Interactivity | Modular Vanilla JavaScript (`projects-data.js` + `main.js`) — no bundler or framework overhead |
| Typography | `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` |
| Hosting | GitHub Pages (`.nojekyll`, static root deployment from `main`) |

---

## Repository Structure

```text
Portfolio/
├── index.html                           # Main semantic page entry point
├── .nojekyll                            # Clean static serving on GitHub Pages
├── README.md                            # Project documentation
├── css/
│   └── styles.css                       # Design tokens, themes, layout, modal & responsive rules
├── js/
│   ├── projects-data.js                 # Single source of truth for project cards & case studies
│   └── main.js                          # Theme toggle, nav spy, filters, modal, copy & mailto logic
└── assets/
    ├── Daksh_Parmar_Resume.pdf          # Downloadable resume PDF
    ├── favicon.svg                      # Vector DP monogram favicon
    ├── profile.jpg                      # Executive headshot
    └── projects/
        ├── student-performance-overview.png
        ├── student-performance-ml.png
        ├── runtimezero-arch.svg
        ├── cinematch-preview.svg
        ├── event-pay-arch.svg
        └── portfolio-system.svg
```

---

## Run Locally

No package installation or build step is required.

```bash
git clone https://github.com/Daksh2477/Portfolio.git
cd Portfolio

# Serve locally with Python (recommended for clean relative paths)
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Author & Contact

**Daksh Dilipkumar Parmar**  
B.E. Computer Science Engineering (Data Science) · NEWLJIET, Ahmedabad

- **GitHub:** [@Daksh2477](https://github.com/Daksh2477)
- **LinkedIn:** [linkedin.com/in/daksh-parmar-44457b317](https://www.linkedin.com/in/daksh-parmar-44457b317/)
- **Email:** [daksh2477@gmail.com](mailto:daksh2477@gmail.com)
- **Phone:** +91-9624781429
