import { Routes } from '@angular/router';
import { TaskForm } from './task-form/task-form';
import { UserForm } from './user-form/user-form';

export const routes: Routes = [
  { 
    path: 'tasks/new', 
    component: TaskForm 
},
  { 
    path: 'users/new', 
    component: UserForm 
  },
];