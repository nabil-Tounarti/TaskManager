import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../../../core/models/task.model';

@Component({
  selector: 'app-task-detail-dialog',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-detail-dialog.html',
  styleUrl: './task-detail-dialog.css'
})
export class TaskDetailDialog {
  data = inject<{ task: Task }>(DIALOG_DATA);
  ref = inject(DialogRef);
  
  title = this.data.task.title;
  description = this.data.task.description;

  save() {
    this.ref.close({ 
      action: 'UPDATE', 
      task: { ...this.data.task, title: this.title, description: this.description } 
    });
  }

  delete() {
    if(confirm('Supprimer cette tâche ?')) {
      this.ref.close({ action: 'DELETE', id: this.data.task.id });
    }
  }
}
