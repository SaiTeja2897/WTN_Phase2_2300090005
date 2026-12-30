# Day 21 — Routing Transitions and Node.js

**Author:** Basava Sai Teja  
**Program:** Wipro TalentNext Phase 2

## Project Structure
- `client/` — React Vite app demonstrating nested routing (`<Outlet />`), dynamic parameters (`/students/:id`), and programmatic navigation (`useNavigate`).
- `server/` — Node.js backend using built-in `http`, `fs`, `Buffer`, and `Streams`.

## Node.js Core Concepts Explained
- **Node Modules:** Reusable JavaScript files/packages loaded via CommonJS (`require` / `module.exports`) or ES Modules (`import` / `export`). Built-in modules include `http`, `fs`, and `path`.
- **npm (Node Package Manager):** Manages project dependencies, scripts, and versions via `package.json`.
- **Buffers:** Fixed-size chunks of raw binary memory (`Buffer.from(...)`) used to handle binary data outside the V8 heap.
- **Streams:** Event-driven interfaces (`Readable`, `Writable`, `Duplex`, `Transform`) that process data piece-by-piece (`createReadStream`, `.pipe()`) without loading entire files into memory.
- **File System (`fs`):** Built-in module providing synchronous and asynchronous file operations (`readFileSync`, `writeFileSync`, `createReadStream`).

## How to Run

### 1. React Client
```bash
cd client
npm install
npm run dev
```

### 2. Node.js HTTP Server
```bash
cd server
npm start
# Endpoints: http://localhost:5000/students and http://localhost:5000/students/1
```

### 3. File System, Buffer & Streams Demo
```bash
cd server
npm run demo:streams
```
