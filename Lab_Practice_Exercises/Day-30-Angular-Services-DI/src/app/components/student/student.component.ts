import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="grid">
      <section class="card">
        <h2>{{ editingId !== null ? 'Edit Student #' + editingId : 'Add Student' }}</h2>
        <form (ngSubmit)="saveStudent()">
          <label>
            Name:
            <input type="text" [(ngModel)]="formModel.studentName" name="studentName" required />
          </label>
          <label>
            Department:
            <input type="text" [(ngModel)]="formModel.department" name="department" required />
          </label>
          <label>
            Email:
            <input type="email" [(ngModel)]="formModel.email" name="email" required />
          </label>
          <label>
            Marks:
            <input type="number" [(ngModel)]="formModel.marks" name="marks" min="0" max="100" required />
          </label>

          <div class="btn-row">
            <button type="submit">{{ editingId !== null ? 'Update' : 'Add Student' }}</button>
            @if (editingId !== null) {
              <button type="button" class="secondary" (click)="resetForm()">Cancel</button>
            }
          </div>
        </form>
      </section>

      <section class="card">
        <h2>Student Directory (Injected via StudentService)</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Dept</th>
              <th>Email</th>
              <th>Marks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (student of students; track student.studentId) {
              <tr>
                <td>{{ student.studentId }}</td>
                <td>{{ student.studentName }}</td>
                <td>{{ student.department }}</td>
                <td>{{ student.email }}</td>
                <td>{{ student.marks }}</td>
                <td class="actions">
                  <button class="edit" (click)="startEdit(student.studentId)">Edit</button>
                  <button class="delete" (click)="removeStudent(student.studentId)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </section>
    </div>
  `,
  styles: [`
    .grid { display: grid; grid-template-columns: 320px 1fr; gap: 1.25rem; align-items: start; }
    .card {
      background: #fff;
      padding: 1.25rem;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    h2 { margin-top: 0; color: #1e3a8a; font-size: 1.15rem; }
    label { display: block; margin-bottom: 0.7rem; font-size: 0.9rem; }
    input {
      width: 100%;
      padding: 0.45rem 0.6rem;
      margin-top: 0.2rem;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      box-sizing: border-box;
    }
    .btn-row, .actions { display: flex; gap: 0.5rem; }
    button {
      background: #2563eb;
      color: #fff;
      border: none;
      padding: 0.45rem 0.85rem;
      border-radius: 6px;
      cursor: pointer;
    }
    button.secondary { background: #6b7280; }
    button.edit { background: #d97706; padding: 0.3rem 0.6rem; }
    button.delete { background: #dc2626; padding: 0.3rem 0.6rem; }
    table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
    th, td { padding: 0.65rem; border-bottom: 1px solid #e5e7eb; text-align: left; }
    th { background: #eff6ff; color: #1e3a8a; }
  `],
})
export class StudentComponent implements OnInit {
  private readonly studentService = inject(StudentService);

  students: Student[] = [];
  editingId: number | null = null;
  formModel: Omit<Student, 'studentId'> = {
    studentName: '',
    department: '',
    email: '',
    marks: 0,
  };

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  saveStudent(): void {
    if (!this.formModel.studentName.trim()) return;
    if (this.editingId !== null) {
      this.studentService.updateStudent(this.editingId, this.formModel);
    } else {
      this.studentService.addStudent(this.formModel);
    }
    this.resetForm();
    this.loadStudents();
  }

  startEdit(id: number): void {
    const found = this.studentService.getStudentById(id);
    if (!found) return;
    this.editingId = found.studentId;
    this.formModel = {
      studentName: found.studentName,
      department: found.department,
      email: found.email,
      marks: found.marks,
    };
  }

  removeStudent(id: number): void {
    this.studentService.deleteStudent(id);
    if (this.editingId === id) {
      this.resetForm();
    }
    this.loadStudents();
  }

  resetForm(): void {
    this.editingId = null;
    this.formModel = { studentName: '', department: '', email: '', marks: 0 };
  }
}
