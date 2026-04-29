import { Routes } from '@angular/router';
import { LoginComponent } from './feature/auth/login/login';
import { Board } from './feature/kanban/components/board/board';
import { authGuard, publicGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./feature/auth/login/login').then(m => m.LoginComponent),
    canMatch: [publicGuard] // Only match if NOT logged in
  },
  {
    path: 'tasks',
    loadComponent: () => import('./feature/kanban/components/board/board').then(m => m.Board),
    canMatch: [authGuard] // Only match if logged in
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'tasks' // This will trigger the guards above
  },
  {
    path: '**',
    redirectTo: 'tasks'
  }
];
