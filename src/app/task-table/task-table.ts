import { Component, OnInit } from '@angular/core';
import { StatusBadge } from '../status-badge/status-badge';
import { CommonModule, DatePipe} from '@angular/common';
import { TaskService } from '../task-service';
import {RouterLink} from '@angular/router';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-task-table',
  imports: [StatusBadge, CommonModule, DatePipe, RouterLink, ConfirmDialog],
  templateUrl: './task-table.html',
  styleUrl: './task-table.scss',
})
export class TaskTable implements OnInit {
  constructor(public taskService: TaskService) {}

  showConfirmDialog = false;
  taskIdToDelete: string | null = null;

  ngOnInit(): void {
    this.taskService.loadTasks();
  }
  onDeleteTask(taskId: string): void {
    this.taskService.deleteTask(taskId);
    this.showConfirmDialog = true;
  }

  onConfirmDelete(): void {
    if (this.taskIdToDelete) {
      this.taskService.deleteTask(this.taskIdToDelete);
    }
    this.showConfirmDialog = false;
    this.taskIdToDelete = null;
  }

  onCancelDelete(): void {
    this.showConfirmDialog = false;
    this.taskIdToDelete = null;
  }
}
 




