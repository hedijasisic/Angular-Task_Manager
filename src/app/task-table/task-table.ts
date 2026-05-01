import { Component } from '@angular/core';
import { StatusBadge } from '../status-badge/status-badge';

interface ITask {
"id": string; // "1", "2", "3"...
"title": string; // naziv taska
"projectName": string; // naziv projekta kojem task pripada
"assignedTo": string; // ID korisnika kojem je task dodijeljen
"status": string; // "To Do", "In Progress", "Done"
"dueDate": string; // rok za završetak taska, npr. "2025-06-15"
}

@Component({
  selector: 'app-task-table',
  imports: [StatusBadge],
  templateUrl: './task-table.html',
  styleUrl: './task-table.scss',
})
export class TaskTable {
  Users = [
    {id: '1', name: 'Hedija', email: 'hedija@gmail.com', role: 'Admin', password: 'hedija123'},
    {id: '2', name: 'Merima', email: 'merima@gmail.com', role: 'Regular', password: 'merima123'},
    {id: '3', name: 'Faris', email: 'faris@gmail.com', role: 'Regular', password: 'faris123'},
    {id: '4', name: 'Lejana', email: 'lejana@gmail.com', role: 'Regular', password: 'lejana123'},
  ]
  Tasks = [
    {id: '1', title: 'Design homepage', projectName: 'Website Redesign', assignedTo: '2', status: 'To Do', dueDate: '2026-06-15'},
    {id: '2', title: 'Implement login', projectName: 'Mobile App', assignedTo: '3', status: 'In Progress', dueDate: '2026-07-01'},
    {id: '3', title: 'Write unit tests', projectName: 'API Development', assignedTo: '4', status: 'Done', dueDate: '2026-05-30'},
    {id: '4', title: 'Create database schema', projectName: 'School Management System', assignedTo: '1', status: 'To Do', dueDate: '2026-08-20'},
  ]

















}
