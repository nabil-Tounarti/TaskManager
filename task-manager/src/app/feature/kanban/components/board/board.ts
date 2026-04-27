import { Component, computed, inject, OnInit } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem, DragDropModule } from '@angular/cdk/drag-drop';
import { TaskService } from './../../../../core/services/task';
import { Task, TaskStatus } from './../../../../core/models/task.model';
import { ColumnComponent } from '../column/column';

@Component({
  selector: 'app-board',
  imports: [DragDropModule, ColumnComponent],
  templateUrl: './board.html',
  styleUrl: './board.css',
})
export class Board implements OnInit {
  private taskService = inject(TaskService);
  public board = this.taskService.board;

  ngOnInit() {
    this.taskService.fetchTasks();
  }

  totalTasks = computed(() => {
    return this.board().reduce((acc , col) => acc + col.tasks.length, 0 );
  });

  drop(event: CdkDragDrop<Task[]>, columnStatus: TaskStatus) {
    const task = event.item.data as Task;

    if (!task) {
      console.warn("Le drag data est vide ! Vérifiez [cdkDragData] dans le HTML.");
      return;
    }

    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      
      this.taskService.updateTaskStatus(task, columnStatus);
    }
  }
}
