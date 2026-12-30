# Day 29 - Angular Lifecycle Methods

## Project Description
This Angular 19 application demonstrates all 8 Angular component lifecycle hooks in execution order, logging every hook to both the browser console (`console.log`) and an on-screen Lifecycle Log Viewer.

## Lifecycle Hooks Demonstrated
1. **`ngOnChanges(changes: SimpleChanges)`**: Tracks `@Input()` property changes (`studentName`, `marks`).
2. **`ngOnInit()`**: Loads initial student records and starts a 1-second interval timer.
3. **`ngDoCheck()`**: Runs on every Angular change detection cycle.
4. **`ngAfterContentInit()`**: Fires once projected `<ng-content>` is initialized.
5. **`ngAfterContentChecked()`**: Fires after projected content is checked.
6. **`ngAfterViewInit()`**: Fires after the component's view and child views are initialized.
7. **`ngAfterViewChecked()`**: Fires after the component's view is checked.
8. **`ngOnDestroy()`**: Cleans up the interval timer (`clearInterval`) when the component is unmounted.

## How to Run
```bash
npm install
npm start
```

## Author
Basava Sai Teja
