# WTN Phase 2 — `2300090005`

**Author:** Basava Sai Teja  
**Roll Number:** `2300090005`  
**Repository:** [WTN_Phase2_2300090005](https://github.com/SaiTeja2897/WTN_Phase2_2300090005)

---

## Repository Structure

```text
WTN_Phase2_2300090005/
├── README.md
├── .gitignore
├── Lab_Practice_Exercises/
│   ├── Day-01-Spring-REST/
│   ├── ...
│   └── Day-33-Angular-Material-Evaluation/
└── Capstone_Project/
    └── busgo/
        ├── backend/      # Spring Boot + JDBC (H2 / MySQL)
        ├── frontend/     # React + Vite
        ├── database/     # SQL schema
        ├── start-windows.bat
        └── README.md
```

---

## Lab Practice Exercises (`Day-01` – `Day-33`)

Each lab folder includes its source code, `README.md`, and a `screenshots/` folder.

| Days | Track | Topics Covered |
|---|---|---|
| **Day 01 – 06** | Spring Boot & JPA | Spring REST, Spring Data JPA, Pagination & Relationships, Exception Handling, Testing & Mocking, OpenAPI |
| **Day 07 – 12** | Microservices & Spring Cloud | Intro to Microservices, Monolith Decomposition, Eureka & OpenFeign, Spring Cloud Gateway, Resilience4J Circuit Breaker, Kafka Event-Driven |
| **Day 13** | GenAI & Backend Evaluation | Architecture docs, SQL queries, code review, Postman collection |
| **Day 14 – 23** | React & Node.js | React Setup, Components, Props & State, Events/Refs/Lifecycle, Forms, HOC & Render Props, Context & Router, Node.js, Backend Integration, Mini-Project |
| **Day 24** | TypeScript | TypeScript fundamentals & typed models |
| **Day 25 – 33** | Angular | Angular CLI, Components & Binding, Directives & Pipes, Nested Components, Lifecycle, Services & DI, Routing & REST, Forms, Angular Material Evaluation |

---

## Capstone Project — BusGo

A full-stack bus booking web application built with **React (Vite)**, **Spring Boot (Java 17+)**, and **SQL (H2 by default, optional MySQL)**.

### Live Deployment
- **User app:** https://capstoneproject-bice.vercel.app/
- **Admin panel:** https://capstoneproject-bice.vercel.app/admin.html
- **Backend API:** https://main-wtn-phase2-2300090005-basavas-workspace.light-cloud.io/api/data

### Prerequisites
- Java 17+
- Maven
- Node.js 18+

### How to Run

1. **Start the backend** (runs on `http://localhost:8085`):
   ```bash
   cd Capstone_Project/busgo/backend
   mvn spring-boot:run
   ```
   *(Uses an H2 file database at `backend/data/busgo` by default. For MySQL, set `DB_PASSWORD` and run with `-Dspring-boot.run.profiles=mysql`.)*

2. **Start the frontend** (runs on `http://localhost:5173`):
   ```bash
   cd Capstone_Project/busgo/frontend
   npm install
   npm run dev
   ```

3. **Open in browser:**
   - **User app:** https://capstoneproject-bice.vercel.app/
   - **Admin panel:** https://capstoneproject-bice.vercel.app/admin.html

Alternatively, on Windows you can double-click `Capstone_Project/busgo/start-windows.bat`.

> **Note:** Local demo application only — the API does not include server-side authentication.
