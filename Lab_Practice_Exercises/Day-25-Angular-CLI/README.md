# Day 25 - Angular Overview and Angular CLI

## Project Description
This project demonstrates the Angular 19 standalone application structure generated with the Angular CLI, featuring `HeaderComponent`, `FooterComponent`, `HomeComponent`, and `StudentComponent`.

## Angular Workspace Files & Folders Explained
- **`src/`**: Contains the application source code, `index.html`, `main.ts`, and `styles.css`.
- **`src/app/`**: Houses the root `AppComponent`, `app.config.ts`, `app.routes.ts`, and feature components (`header`, `footer`, `home`, `student`).
- **`assets/` (or `public/` in Angular 18/19)**: Stores static assets like images, icons, and fonts copied directly into the build output.
- **`angular.json`**: Workspace configuration defining build targets, serve options, polyfills, global styles, and asset paths.
- **`package.json`**: Lists Angular dependencies (`@angular/core`, `@angular/router`, `rxjs`, etc.), devDependencies (`@angular/cli`), and npm scripts.
- **`src/main.ts`**: Entry point that calls `bootstrapApplication(AppComponent, appConfig)` to mount the root standalone component.

## Essential Angular CLI Commands
| Command | Purpose |
|---|---|
| `ng new <app-name>` | Create a new Angular workspace |
| `ng serve` | Start the local dev server on `http://localhost:4200` |
| `ng generate component <name>` (`ng g c <name>`) | Generate a new standalone component |
| `ng generate service <name>` (`ng g s <name>`) | Generate an injectable service |
| `ng build` | Compile the application for production into `dist/` |
| `ng test` | Run unit tests via Karma/Jasmine |

## How to Run
```bash
npm install
npm start
```
Open `http://localhost:4200` in your browser.

## Author
Basava Sai Teja
