import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-task-form-dialog',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form-dialog.html', 
  styleUrl: './task-form-dialog.css'
})
export class TaskFormDialog {
  // On précise le type entre les chevrons < >
  ref = inject(DialogRef<{ title: string; description: string }>);
  
  title = '';
  description = '';

  save() {
    this.ref.close({ title: this.title, description: this.description });
  }
}
