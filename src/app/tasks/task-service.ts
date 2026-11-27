import { Service } from '@angular/core';
import { dummyTasks } from './dummy-tasks';
import { AddNewTaskModel } from './task/task.model';

@Service()
export class TaskService {

    getUsserTasks(userId: string) {
        return dummyTasks.filter(task => task.userId === userId);
    }

    addTask(task: AddNewTaskModel, userId: string) {
        dummyTasks.unshift({
            id: Math.random().toString(36).substring(2, 9),
            userId: userId,
            title: task.title,
            summary: task.summary,
            dueDate: task.dueDate
        });
    }

    removeTask(taskId: string) {
        const index = dummyTasks.findIndex(task => task.id === taskId);
        if (index !== -1) {
            dummyTasks.splice(index, 1);
        }
    }

}
