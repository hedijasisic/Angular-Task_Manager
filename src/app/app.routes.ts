import { Routes } from '@angular/router';
import { TaskForm } from './task-form/task-form';
import { UserForm } from './user-form/user-form';
import { LoginForm } from './login-form/login-form';
import { Dashboard } from './dashboard/dashboard';
import { TaskCardList } from './task-card-list/task-card-list';
import { UserTable } from './user-table/user-table';
import { TaskTable } from './task-table/task-table';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';
import { AdminPanel } from './admin-panel/admin-panel';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginForm
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },
  {
    path: 'tasks',
    component: TaskCardList,
    canActivate: [authGuard]
  },
  { path: 'admin',
    component: AdminPanel,
    canActivate: [authGuard, adminGuard],
    children: [
      {
        path: '', redirectTo: 'users', pathMatch: 'full'
      },
      {
        path: 'users',
        component: UserTable
      },
      {
        path: 'users/new',
        component: UserForm
      },
      {
        path: 'users/:id/edit',
        component: UserForm
      },
      {
        path: 'tasks',
        component: TaskTable
      },
      {
        path: 'tasks/new',
        component: TaskForm
      },
      {
        path: 'tasks/:id/edit',
        component: TaskForm
      }
    ]
  },
  {
    path: '**',
    component: NotFound
  },
];