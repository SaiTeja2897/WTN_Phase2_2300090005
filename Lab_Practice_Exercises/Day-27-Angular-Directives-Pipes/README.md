# Day 27 - Angular Directives and Pipes

## Project Description
This Angular 19 application demonstrates modern control flow (`@if`, `@for`, `@switch`), traditional structural directives (`*ngIf`, `*ngFor`, `*ngSwitch`), attribute directives (`ngClass`, `ngStyle`), built-in pipes, and department-based student filtering.

## Features Demonstrated
1. **Modern Control Flow**: `@if` / `@else`, `@for` with `track`, and `@switch` / `@case` / `@default`.
2. **Traditional Structural Directives**: `*ngIf`, `*ngFor`, and `*ngSwitch` toggleable section.
3. **Attribute Directives**:
   - `[ngClass]` highlights top scorers (`marks >= 90`).
   - `[ngStyle]` dynamically styles mark colors based on score threshold.
4. **Built-in Pipes**:
   - `UpperCasePipe` (`| uppercase`)
   - `LowerCasePipe` (`| lowercase`)
   - `DecimalPipe` (`| number:'1.1-2'`)
   - `CurrencyPipe` (`| currency:'INR':'symbol':'1.0-0'`)
   - `DatePipe` (`| date:'mediumDate'`)
5. **Department Filtering**: Dropdown filter for `ALL`, `CSE`, `ECE`, `IT`, `AI & DS`.

## How to Run
```bash
npm install
npm start
```

## Author
Basava Sai Teja
