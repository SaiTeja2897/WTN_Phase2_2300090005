# Day 26 - Angular Components and Data Binding

## Project Description
This Angular 19 application demonstrates all four core data-binding mechanisms in Angular across `StudentComponent` and `StudentProfileComponent`.

## Data Binding Techniques Covered
1. **Interpolation (`{{ }}`)**: Displays component properties such as `studentName`, `department`, and `marks`.
2. **Property Binding (`[src]`, `[disabled]`, `[alt]`)**: Dynamically binds image URLs and button disabled states.
3. **Event Binding (`(click)`)**: Triggers methods like `awardBonus()`, `resetMarks()`, and `toggleLock()`.
4. **Two-Way Binding (`[(ngModel)]`)**: Uses `FormsModule` to synchronize input fields with component state in real time.

## Project Structure
```text
Day-26-Angular-Components-Binding/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── README.md
├── screenshots/
│   └── .gitkeep
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css
    └── app/
        ├── app.component.ts
        ├── app.config.ts
        └── components/
            ├── student/student.component.ts
            └── student-profile/student-profile.component.ts
```

## How to Run
```bash
npm install
npm start
```

## Author
Basava Sai Teja
