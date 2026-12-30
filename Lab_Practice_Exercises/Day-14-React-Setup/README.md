# Day 14 — Introduction to React and Project Setup

**Author:** Basava Sai Teja  
**Program:** Wipro TalentNext Phase 2  
**Project Name:** `student-react-app`

## Overview
This lab exercise introduces React 18 with Vite, demonstrating how a modern React application is structured and bootstrapped, and implements a `Welcome` component displaying student information.

## Key Files Explained

| File / Folder | Purpose |
| :--- | :--- |
| `package.json` | Project manifest containing app metadata (`student-react-app`), npm scripts (`dev`, `build`, `preview`), React dependencies (`react`, `react-dom`), and Vite devDependencies. |
| `index.html` | Single-page HTML shell with `<div id="root"></div>` where React mounts the virtual DOM, and `<script type="module" src="/src/main.jsx">`. |
| `vite.config.js` | Vite configuration enabling `@vitejs/plugin-react` for JSX compilation and Fast Refresh (HMR). |
| `public/` | Static assets served directly at `/` without bundling (e.g., `student-badge.svg`). |
| `src/` | Source directory containing React components, styles, and entry files. |
| `src/main.jsx` | Application entry point that uses `createRoot` from `react-dom/client` to render `<App />` inside `<StrictMode>`. |
| `src/App.jsx` | Root React component composing the page layout and rendering `<Welcome />`. |
| `src/components/Welcome.jsx` | Functional component rendering structured student information. |

## Vite Setup Commands

To scaffold a new Vite React project from scratch:
```bash
npm create vite@latest student-react-app -- --template react
cd student-react-app
npm install
npm run dev
```

## How to Run This Project

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (default: `http://localhost:5173`).

To create a production bundle:
```bash
npm run build
npm run preview
```
