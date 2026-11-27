import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type TaskModel } from './task.model';
import { Card } from '../../shared/card/card';

@Component({
  imports: [Card],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class Task {
  @Input({required: true}) Task!: TaskModel;
  @Output() completeTask = new EventEmitter<string>();

  onCompleteTask() {
    this.completeTask.emit(this.Task.id);
  }
}
