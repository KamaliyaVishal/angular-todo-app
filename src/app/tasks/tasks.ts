import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { dummyTasks } from './dummy-tasks';
import { AddTask } from './add-task/add-task';
import { AddNewTaskModel } from './task/task.model';
import { TaskService } from './task-service';

@Component({
  imports: [Task, AddTask],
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

  onTaskCompleted(taskId: string) {
    this.taskService.removeTask(taskId);
  }

  onNewTaskAdd() {
    this.isNewTaskAdded = true;
  }

  onCancelAddTask() {
    this.isNewTaskAdded = false;
  }

  onTaskAdded(newTask: AddNewTaskModel) {
    this.taskService.addTask(newTask, this.userId);
  }

}
