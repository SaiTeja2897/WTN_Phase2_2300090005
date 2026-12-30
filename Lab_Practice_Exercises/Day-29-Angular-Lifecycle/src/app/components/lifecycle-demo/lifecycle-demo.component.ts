import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';

interface Student {
  id: number;
  name: string;
  department: string;
  marks: number;
}

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  template: `
    <div class="demo-card">
      <h3>LifecycleDemoComponent (Mounted)</h3>
      <p><strong>&#64;Input() Student Name:</strong> {{ studentName }}</p>
      <p><strong>&#64;Input() Marks:</strong> {{ marks }}</p>
      <p><strong>Active Timer (ngOnDestroy cleanup):</strong> {{ elapsedSeconds }}s</p>

      <div class="projected">
        <ng-content></ng-content>
      </div>

      <h4>Students Loaded in ngOnInit():</h4>
      <ul>
        @for (s of students; track s.id) {
          <li>#{{ s.id }} {{ s.name }} ({{ s.department }}) - {{ s.marks }} marks</li>
        }
      </ul>
    </div>
  `,
  styles: [`
    .demo-card {
      background: #fff;
      border-left: 5px solid #059669;
      padding: 1.25rem;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    h3 { margin-top: 0; color: #065f46; }
    .projected {
      background: #ecfdf5;
      padding: 0.6rem 0.9rem;
      border-radius: 6px;
      margin: 0.75rem 0;
    }
    ul { padding-left: 1.25rem; margin: 0.4rem 0 0; }
  `],
})
export class LifecycleDemoComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() studentName = 'Basava Sai Teja';
  @Input() marks = 90;
  @Output() lifecycleEvent = new EventEmitter<string>();

  students: Student[] = [];
  elapsedSeconds = 0;
  private timerId?: ReturnType<typeof setInterval>;

  private recordHook(hook: string, detail = ''): void {
    const timestamp = new Date().toLocaleTimeString();
    const message = `[${timestamp}] ${hook}${detail ? ': ' + detail : ''}`;
    console.log(message);
    queueMicrotask(() => this.lifecycleEvent.emit(message));
  }

  ngOnChanges(changes: SimpleChanges): void {
    const changedKeys = Object.keys(changes)
      .map((key) => `${key} (${changes[key].previousValue} -> ${changes[key].currentValue})`)
      .join(', ');
    this.recordHook('1. ngOnChanges', changedKeys);
  }

  ngOnInit(): void {
    this.students = [
      { id: 1, name: 'Basava Sai Teja', department: 'CSE', marks: 94 },
      { id: 2, name: 'Ananya Sharma', department: 'ECE', marks: 88 },
      { id: 3, name: 'Rahul Verma', department: 'IT', marks: 82 },
    ];
    this.timerId = setInterval(() => {
      this.elapsedSeconds++;
    }, 1000);
    this.recordHook('2. ngOnInit', 'Loaded 3 student records & started interval timer');
  }

  ngDoCheck(): void {
    this.recordHook('3. ngDoCheck', 'Change detection cycle');
  }

  ngAfterContentInit(): void {
    this.recordHook('4. ngAfterContentInit', 'Projected ng-content initialized');
  }

  ngAfterContentChecked(): void {
    this.recordHook('5. ngAfterContentChecked', 'Projected content checked');
  }

  ngAfterViewInit(): void {
    this.recordHook('6. ngAfterViewInit', 'Component view & children initialized');
  }

  ngAfterViewChecked(): void {
    this.recordHook('7. ngAfterViewChecked', 'Component view checked');
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
    this.recordHook('8. ngOnDestroy', 'Cleared interval timer & cleaned up resources');
  }
}
