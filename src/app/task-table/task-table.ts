import { Component } from '@angular/core';
import { StatusBadge } from '../status-badge/status-badge';

@Component({
  selector: 'app-task-table',
  imports: [StatusBadge],
  templateUrl: './task-table.html',
  styleUrl: './task-table.scss',
})
export class TaskTable {}
