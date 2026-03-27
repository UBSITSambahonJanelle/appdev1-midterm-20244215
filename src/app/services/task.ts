import { Injectable } from '@angular/core';
import { Task, TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasks: Task[] = [
    {
      id: 1,
      title: 'Design Homepage',
      description: 'Create wireframes and mockups for the homepage layout.',
      dueDate: '2025-07-10',
      status: 'Completed',
      priority: 'High'
    },
    {
      id: 2,
      title: 'Setup Database',
      description: 'Configure PostgreSQL and create initial schema.',
      dueDate: '2025-07-15',
      status: 'In Progress',
      priority: 'High'
    },
    {
      id: 3,
      title: 'Write Unit Tests',
      description: 'Write unit tests for the authentication module.',
      dueDate: '2025-07-20',
      status: 'Pending',
      priority: 'Medium'
    },
    {
      id: 4,
      title: 'Update README',
      description: 'Document setup instructions and project overview.',
      dueDate: '2025-07-25',
      status: 'Pending',
      priority: 'Low'
    },
    {
      id: 5,
      title: 'Deploy to Vercel',
      description: 'Configure and deploy the Angular app to Vercel.',
      dueDate: '2025-07-30',
      status: 'Pending',
      priority: 'Medium'
    }
  ];

  private nextId = 6;

  getTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }

  addTask(task: Omit<Task, 'id'>): void {
    this.tasks.push({ ...task, id: this.nextId++ });
  }

  updateTask(updated: Task): void {
    const index = this.tasks.findIndex(t => t.id === updated.id);
    if (index !== -1) {
      this.tasks[index] = { ...updated };
    }
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  toggleStatus(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return;
    const cycle: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];
    const currentIndex = cycle.indexOf(task.status);
    task.status = cycle[(currentIndex + 1) % cycle.length];
  }
}
// TaskFlow Service - Handles CRUD operations