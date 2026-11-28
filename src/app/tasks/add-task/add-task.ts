import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { NgForm } from '@angular/forms';
import { TaskService } from '../task-service';

@Component({
  standalone: false,
  selector: 'app-add-task',
  styleUrl: './add-task.css',
  templateUrl: './add-task.html',
})
export class AddTask {

  @Input({ required: true }) userId!: string;
  @Output() close = new EventEmitter<void>();

  private taskService = inject(TaskService);

  title = '';
  summary = '';
  dueDate = '';

  onCancel() {
    this.close.emit();
  }

  onSubmit(form: NgForm) {
    if (!form.valid) {
      return;
    }

    this.taskService.addTask({
      title: this.title,
      summary: this.summary,
      dueDate: this.dueDate
    }, this.userId);

    this.close.emit();
  }

}
