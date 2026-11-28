import { Component, inject, Input } from '@angular/core';
import { TaskService } from '../task-service';
import { type TaskModel } from './task.model';

@Component({
  standalone: false,
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class Task {
  @Input({ required: true }) Task!: TaskModel;
  private taskService = inject(TaskService);

  onCompleteTask() {
    this.taskService.removeTask(this.Task.id);
  }
}
