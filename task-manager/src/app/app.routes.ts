import { Routes } from '@angular/router';
import { LoginComponent } from './feature/auth/login/login';
import { Board } from './feature/kanban/components/board/board';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'tasks', component: Board },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
