# Day 33 - Angular Material and Angular Evaluation

## Project Description
This Angular 19 + Angular Material Student Management Dashboard serves as the Angular mini-project evaluation, integrating full CRUD REST APIs (`http://localhost:8080/students`) with Material UI components.

## Angular Material Modules Implemented
- `MatToolbarModule` — Top application bar with "Add Student" action
- `MatSidenavModule` — Side navigation drawer
- `MatTableModule` — Student data table
- `MatPaginatorModule` — Client-side pagination (`[5, 10, 20]`)
- `MatSortModule` — Column sorting
- `MatFormFieldModule` & `MatInputModule` — Live search filter and dialog form inputs
- `MatButtonModule` — Material flat/text buttons
- `MatDialogModule` — Modal dialog (`StudentDialogComponent`) for Create & Edit

## How to Run
1. Start the Spring Boot Student Management backend on `http://localhost:8080` (with CORS enabled).
2. Run the Angular Material app:
```bash
npm install
npm start
```

## Author
Basava Sai Teja
