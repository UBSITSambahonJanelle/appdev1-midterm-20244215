import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [FormsModule, NgIf, RouterLink],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.css'
})
export class TaskEditComponent implements OnInit {
  task: Task | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.parent?.snapshot.paramMap.get('id'));
    const original = this.taskService.getTaskById(id);
    if (original) {
      this.task = { ...original };
    }
  }

  save(): void {
    if (!this.task?.title.trim()) {
      alert('Title is required!');
      return;
    }
    this.taskService.updateTask(this.task!);
    this.router.navigate(['/tasks', this.task!.id, 'info']);
  }
}