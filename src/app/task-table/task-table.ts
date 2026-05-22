import { Component } from '@angular/core';
import { StatusBadge } from '../status-badge/status-badge';
import { CommonModule } from '@angular/common';
import { ITask } from '../task.interface';
import { IUser } from '../user.interface';

@Component({
  selector: 'app-task-table',
  imports: [StatusBadge, CommonModule],
  templateUrl: './task-table.html',
  styleUrl: './task-table.scss',
})
export class TaskTable {
  Users: IUser[] = [
    {id: '1', name: 'Hedija', email: 'hedija@gmail.com', role: 'Admin', password: 'hedija123'},
    {id: '2', name: 'Merima', email: 'merima@gmail.com', role: 'Regular', password: 'merima123'},
    {id: '3', name: 'Faris', email: 'faris@gmail.com', role: 'Regular', password: 'faris123'},
    {id: '4', name: 'Lejana', email: 'lejana@gmail.com', role: 'Regular', password: 'lejana123'},
  ]
  Tasks: ITask[] = [
    {id: '1', title: 'Design homepage', projectName: 'Website Redesign', assignedTo: this.Users[0].name, status: 'To Do', dueDate: '2026-06-15'},
    {id: '2', title: 'Implement login', projectName: 'Mobile App', assignedTo: this.Users[2].name, status: 'In Progress', dueDate: '2026-07-01'},
    {id: '3', title: 'Write unit tests', projectName: 'API Development', assignedTo: this.Users[3].name, status: 'Done', dueDate: '2026-05-30'},
    {id: '4', title: 'Create database schema', projectName: 'School Management System', assignedTo: this.Users[1].name, status: 'To Do', dueDate: '2026-08-20'},
  ]

  StatusChanged(taskId: string, newStatus: string) {
    const task = this.Tasks.find(t => t.id === taskId);
    if (task) {
      task.status = newStatus;
    }
  }
 














}
