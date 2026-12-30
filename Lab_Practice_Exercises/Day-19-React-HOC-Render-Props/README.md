# Day 19 — Higher Order Components and Render Props

**Author:** Basava Sai Teja  
**Program:** Wipro TalentNext Phase 2

## Overview
Demonstrates two classic React code-reuse patterns: Higher Order Components (`withLogger`) and Render Props (`DataProvider`).

## Files Implemented
- `src/hoc/withLogger.jsx` — HOC that logs mount, unmount, and prop updates to the console.
- `src/components/StudentList.jsx` — Wrapped with `withLogger(StudentList, 'StudentList')`.
- `src/components/CourseList.jsx` — Wrapped with `withLogger(CourseList, 'CourseList')`.
- `src/components/DataProvider.jsx` — Render Props component managing async data loading and passing `{ data, loading, reload }` to `render()`.

## Comparison: Normal Components vs. HOCs vs. Render Props

| Aspect | Normal Component | Higher Order Component (HOC) | Render Props |
| :--- | :--- | :--- | :--- |
| **Definition** | Standard function/class returning JSX. | Function `(WrappedComponent) => EnhancedComponent`. | Component accepting a function prop (`render` or `children`) that returns JSX. |
| **Primary Use** | UI rendering and local behavior. | Cross-cutting concerns (logging, auth guards, theming) applied around existing components. | Sharing stateful logic/data while giving the caller full control over rendering. |
| **Composition** | Direct JSX nesting. | Static wrapper composition (`withAuth(withLogger(Comp))`). | Dynamic composition inside JSX at render time. |
| **Trade-offs** | Can lead to duplicated logic across components. | Wrapper hell & prop-name collisions if overused. | Deep callback nesting if multiple render-prop components are nested. |

## How to Run

```bash
npm install
npm run dev
```
