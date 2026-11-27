import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AddNewTaskModel } from '../task/task.model';

@Component({
  imports: [FormsModule],
  selector: 'app-add-task',
  styleUrl: './add-task.css',
  templateUrl: './add-task.html',
})
export class AddTask {

  @Output() cancel = new EventEmitter<void>();
  @Output() taskAdded = new EventEmitter<AddNewTaskModel>();

  title = '';
  summary = '';
  dueDate = '';

  onCancel() {
    this.cancel.emit();
  }

  onSubmit() {
    this.taskAdded.emit({
      title: this.title,
      summary: this.summary,
      dueDate: this.dueDate
    });
  }

}
