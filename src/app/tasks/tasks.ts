import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { dummyTasks } from './dummy-tasks';
import { AddTask } from './add-task/add-task';
import { AddNewTaskModel } from './task/task.model';

@Component({
  imports: [Task, AddTask],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {
  @Input({required: true}) name!: string;
  @Input({required: true}) userId!: string;
  isNewTaskAdded = false;
  
  taskList = dummyTasks;

  get selectedUserTasks() {
    return this.taskList.filter(task => task.userId === this.userId);
  }

  onTaskCompleted(taskId: string) {
    this.taskList = this.taskList.filter(task => task.id !== taskId);
  }

  onNewTaskAdd() {
    this.isNewTaskAdded = true;
  }

  onCancelAddTask() {
    this.isNewTaskAdded = false;
  }

  onTaskAdded(newTask: AddNewTaskModel) {
    const taskId = Math.random().toString(36).substring(2, 9);
    this.taskList.unshift({
      id: taskId,
      userId: this.userId,
      title: newTask.title,
      summary: newTask.summary,
      dueDate: newTask.dueDate
    });
    this.isNewTaskAdded = false;
  }

}
