import { AfterViewInit, Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { StudentDialogComponent } from './components/student-dialog/student-dialog.component';
import { Student } from './models/student.model';
import { StudentCrudService } from './services/student-crud.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatSidenavModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit, AfterViewInit {
  private readonly studentService = inject(StudentCrudService);
  private readonly dialog = inject(MatDialog);

  displayedColumns: string[] = ['studentId', 'studentName', 'department', 'email', 'marks', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);
  statusMessage = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadStudents();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadStudents(): void {
    this.studentService.getAll().subscribe({
      next: (students) => {
        this.dataSource.data = students;
        this.statusMessage = `Loaded ${students.length} students from REST API.`;
      },
      error: () => {
        this.statusMessage = 'REST API offline (http://localhost:8080/students). Displaying sample data.';
        this.dataSource.data = [
          { studentId: 1, studentName: 'Basava Sai Teja', department: 'CSE', email: 'teja@example.com', marks: 94 },
          { studentId: 2, studentName: 'Ananya Sharma', department: 'ECE', email: 'ananya@example.com', marks: 88 },
          { studentId: 3, studentName: 'Rahul Verma', department: 'IT', email: 'rahul@example.com', marks: 81 },
        ];
      },
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openCreateDialog(): void {
    const ref = this.dialog.open(StudentDialogComponent, { data: null });
    ref.afterClosed().subscribe((result?: Student) => {
      if (!result) return;
      this.studentService.create(result).subscribe({
        next: () => this.loadStudents(),
        error: () => {
          const nextId = (this.dataSource.data.at(-1)?.studentId ?? 0) + 1;
          this.dataSource.data = [...this.dataSource.data, { ...result, studentId: nextId }];
        },
      });
    });
  }

  openEditDialog(student: Student): void {
    const ref = this.dialog.open(StudentDialogComponent, { data: student });
    ref.afterClosed().subscribe((result?: Student) => {
      if (!result || !student.studentId) return;
      this.studentService.update(student.studentId, result).subscribe({
        next: () => this.loadStudents(),
        error: () => {
          this.dataSource.data = this.dataSource.data.map((s) =>
            s.studentId === student.studentId ? { ...result, studentId: student.studentId } : s
          );
        },
      });
    });
  }

  deleteStudent(id: number): void {
    this.studentService.delete(id).subscribe({
      next: () => this.loadStudents(),
      error: () => {
        this.dataSource.data = this.dataSource.data.filter((s) => s.studentId !== id);
      },
    });
  }
}
