import { Component, inject, Input } from '@angular/core';
import { Card } from '../../shared/card/card';
import { DatePipe } from '@angular/common';

import { type TaskModel } from './task.model';
import { TaskService } from '../task-service';

@Component({
  imports: [Card, DatePipe],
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
