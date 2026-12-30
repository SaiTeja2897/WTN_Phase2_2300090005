# Day 20 — Context API and React Router

**Author:** Basava Sai Teja  
**Program:** Wipro TalentNext Phase 2

## Overview
Implements multi-page navigation with `react-router-dom` and global authentication state with React Context API (`createContext`, `useContext`), including a `ProtectedRoute` guard for the Student Dashboard.

## Key Files
- `src/context/AuthContext.jsx` — Provides `user`, `isAuthenticated`, `login()`, and `logout()`.
- `src/components/ProtectedRoute.jsx` — Redirects unauthenticated visitors to `/login`.
- `src/pages/`: `Home.jsx`, `Student.jsx`, `Courses.jsx`, `About.jsx`, `Login.jsx`, `Dashboard.jsx`.
- `src/App.jsx` — Configures `NavLink` navigation and `<Routes>`.

## How to Run

```bash
npm install
npm run dev
```
