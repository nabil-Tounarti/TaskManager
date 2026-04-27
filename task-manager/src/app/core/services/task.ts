import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';
import { catchError, throwError } from 'rxjs';
import { Task, TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private httpClient = inject(HttpClient);
  private readonly API_URL = `${environment.apiUrl}/tasks`;

  // Source de vérité privée
  private _tasks = signal<Task[]>([]);

  // Board exposé pour les composants (lecture seule)
  public board = computed(() => [
    { 
      id: 'todo', 
      name: TaskStatus.TODO, 
      tasks: this._tasks().filter(t => t.status === TaskStatus.TODO) 
    },
    { 
      id: 'inprogress', 
      name: TaskStatus.IN_PROGRESS, 
      tasks: this._tasks().filter(t => t.status === TaskStatus.IN_PROGRESS) 
    },
    { 
      id: 'done', 
      name: TaskStatus.DONE, 
      tasks: this._tasks().filter(t => t.status === TaskStatus.DONE) 
    }
  ]);

  fetchTasks() {
    this.httpClient.get<Task[]>(this.API_URL)
      .pipe(catchError(this.handleError)) // <--- Appel à la méthode ci-dessous
      .subscribe(data => this._tasks.set(data));
  }

  addTask(title: string, description: string) {
    const newTask = { title, description, status: TaskStatus.TODO };

    this.httpClient.post<Task>(this.API_URL, newTask)
      .pipe(catchError(this.handleError))
      .subscribe(savedTask => {
        this._tasks.update(tasks => [...tasks, savedTask]);
      });
  }

  updateTask(task: Task) {
    this.httpClient.put<Task>(`${this.API_URL}/${task.id}`, task)
      .pipe(catchError(this.handleError))
      .subscribe(updated => {
        this._tasks.update(tasks => tasks.map(t => t.id === updated.id ? updated : t));
      });
  }

  updateTaskStatus(task: Task, newStatus: TaskStatus) {
    if (!task || task.id === undefined) {
      console.error("Erreur : Tentative de mise à jour d'une tâche sans ID", task);
      return;
    }

    const oldState = this._tasks();
    const updatedTask = { ...task, status: newStatus };

    // 2. Mise à jour avec vérification de l'existence de 't'
    this._tasks.update(tasks => 
      tasks.map(t => (t && t.id === task.id) ? updatedTask : t)
    );

    this.httpClient.put<Task>(`${this.API_URL}/${task.id}`, updatedTask)
      .pipe(catchError((err) => {
        this._tasks.set(oldState);
        return this.handleError(err);
      }))
      .subscribe();
  }

  deleteTask(taskId: string) {
    this.httpClient.delete<number>(`${this.API_URL}/${taskId}`)
    .pipe(catchError(this.handleError))
    .subscribe(() => {
      this._tasks.update(tasks => tasks.filter(t => t.id !== taskId));
    })
  }

  /**
   * Gestion centralisée des erreurs HTTP
   * C'est ici que tu peux ajouter un service de notification (Toast/Snackbar)
   */
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Une erreur inconnue est survenue';
    
    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      errorMessage = `Erreur : ${error.error.message}`;
    } else {
      // Erreur côté serveur
      errorMessage = `Code d'erreur : ${error.status}\nMessage : ${error.message}`;
    }
    
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
