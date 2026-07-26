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


export const routes: Routes = [
  { 
    path: 'tasks/new', 
    component: TaskForm 
  },
  { 
    path: 'users/new', 
    component: UserForm,
    canActivate: [authGuard]
  },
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
  { path: 'users', 
    component: UserTable, 
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'tasks/list',
    component: TaskTable,
    canActivate: [authGuard, adminGuard]
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];