import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },
  { path: 'signup', loadComponent: () => import('./components/signup/signup.component').then(m => m.SignupComponent) },
  { 
    path: 'board', 
    loadComponent: () => import('../components/task-board/task-board.component').then(m => m.TaskBoardComponent),
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '/login' }
];
