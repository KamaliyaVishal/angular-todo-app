import { Component, Input } from '@angular/core';
import { dummyTasks } from './dummy-tasks';
import { TaskService } from './task-service';

@Component({
  standalone: false,
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {

  constructor(private taskService: TaskService) { }

  @Input({ required: true }) name!: string;
  @Input({ required: true }) userId!: string;

  isNewTaskAdded = false;
  taskList = dummyTasks;

  get selectedUserTasks() {
    return this.taskService.getUsserTasks(this.userId);
  }

  onNewTaskAdd() {
    this.isNewTaskAdded = true;
  }

  onCloseAddTask() {
    this.isNewTaskAdded = false;
  }

}
