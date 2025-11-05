import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-task.component.html',
  styleUrls: ['./add-task.component.css']
})
export class AddTaskComponent {
  taskForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      priority: ['medium', Validators.required]
    });
  }

  onSubmit() {
    if (this.taskForm.valid) {
      const { title, priority } = this.taskForm.value;
      this.taskService.addTask(title, priority).subscribe({
        next: (newTask) => {
          console.log('Задача добавлена:', newTask);
          this.taskForm.reset({ priority: 'medium' });
        },
        error: (err) => console.error('Ошибка:', err)
      });
    }
  }
}
