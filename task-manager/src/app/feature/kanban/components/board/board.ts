import { Component, computed, inject, OnInit } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem, DragDropModule } from '@angular/cdk/drag-drop';
import { TaskService } from './../../../../core/services/task';
import { Task, TaskStatus } from './../../../../core/models/task.model';
import { ColumnComponent } from '../column/column';
import { Dialog } from '@angular/cdk/dialog';
import { TaskFormDialog } from '../task-form-dialog/task-form-dialog';
import { TaskDetailDialog } from '../task-detail-dialog/task-detail-dialog';

@Component({
  selector: 'app-board',
  imports: [DragDropModule, ColumnComponent],
  templateUrl: './board.html',
  styleUrl: './board.css',
})
export class Board implements OnInit {
  private dialog = inject(Dialog);
  private taskService = inject(TaskService);
  public board = this.taskService.board;

  ngOnInit() {
    this.taskService.fetchTasks();
  }

  totalTasks = computed(() => {
    return this.board().reduce((acc , col) => acc + col.tasks.length, 0 );
  });

  openCreateDialog() {
    const dialogRef = this.dialog.open(TaskFormDialog, {
      minWidth: '400px',
    });

    // Une fois la modale fermée, on récupère le résultat
    dialogRef.closed.subscribe((result: any) => {
      if (result) {
        this.taskService.addTask(result.title, result.description);
      }
    });
  }

  openTaskDetail(task: Task) {
    const dialogRef = this.dialog.open(TaskDetailDialog, {
      data: { task },
      minWidth: '500px'
    });

    dialogRef.closed.subscribe((result: any) => {
      if (!result) return;

      if (result.action === 'DELETE') {
        this.taskService.deleteTask(result.id);
      } else if (result.action === 'UPDATE') {
        this.taskService.updateTask(result.task);
      }
    });
  }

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
