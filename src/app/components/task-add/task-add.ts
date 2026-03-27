import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task';
import { TaskStatus, TaskPriority } from '../../models/task.model';

@Component({
  selector: 'app-task-add',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './task-add.html',
  styleUrl: './task-add.css'
})
export class TaskAddComponent {
  title = '';
  description = '';
  dueDate = '';
  priority: TaskPriority = 'Medium';
  status: TaskStatus = 'Pending';

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  addTask(): void {
    if (!this.title.trim()) {
      alert('Title is required!');
      return;
    }
    this.taskService.addTask({
      title: this.title,
      description: this.description,
      dueDate: this.dueDate,
      priority: this.priority,
      status: this.status
    });
    alert('Task added successfully!');
    this.router.navigate(['/tasks']);
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}