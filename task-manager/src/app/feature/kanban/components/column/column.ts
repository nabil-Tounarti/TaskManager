import { Component, input, output } from '@angular/core';
import { Column } from '../../../../core/models/column.model';
import { Task } from '../../../../core/models/task.model';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { TaskCard } from '../task-card/task-card';

@Component({
  selector: 'app-column',
  imports: [DragDropModule, TaskCard],
  templateUrl: './column.html',
  styleUrl: './column.css',
})
export class ColumnComponent {
  column = input.required<Column>();
  dropped = output<CdkDragDrop<Task[]>>();
  taskSelected = output<Task>();

  onDrop(event: CdkDragDrop<Task[]>) {
    this.dropped.emit(event);
  }

  onTaskClicked(task: Task) {
    this.taskSelected.emit(task);
  }

}
