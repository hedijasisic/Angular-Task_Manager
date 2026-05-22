import { Component } from '@angular/core';
import { StatusBadge } from '../status-badge/status-badge';
import { CommonModule } from '@angular/common';
import { TaskService } from '../task-service';

@Component({
  selector: 'app-task-table',
  imports: [StatusBadge, CommonModule],
  templateUrl: './task-table.html',
  styleUrl: './task-table.scss',
})
export class TaskTable {
  constructor(public taskService: TaskService) {}
  ngOnInit(): void {
    this.taskService.loadTasks();
  }
  onDeleteTask(taskId: string): void {
    this.taskService.deleteTask(taskId);
  }
}
 




