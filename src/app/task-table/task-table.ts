import { Component, OnInit } from '@angular/core';
import { StatusBadge } from '../status-badge/status-badge';
import { CommonModule } from '@angular/common';
import { TaskService } from '../task-service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-task-table',
  imports: [StatusBadge, CommonModule, RouterLink],
  templateUrl: './task-table.html',
  styleUrl: './task-table.scss',
})
export class TaskTable implements OnInit {
  constructor(public taskService: TaskService) {}
  ngOnInit(): void {
    this.taskService.loadTasks();
  }
  onDeleteTask(taskId: string): void {
    this.taskService.deleteTask(taskId);
  }
}
 




