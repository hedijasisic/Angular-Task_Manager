import { Component, OnInit } from '@angular/core';
import { TaskCard } from '../task-card/task-card';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ITask } from '../task.interface';
import { TaskService } from '../task-service';
import { AuthService } from '../auth';

@Component({
  selector: 'app-task-card-list',
  imports: [TaskCard, CommonModule, FormsModule],
  templateUrl: './task-card-list.html',
  styleUrl: './task-card-list.scss',
})
export class TaskCardList implements OnInit {

  FilterTitle : string = '';
  FilterStatus : string = '';
  showOnlyMyTasks : boolean = false;

  constructor(
    public taskService: TaskService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.taskService.loadTasks();
  }
  get filteredTasks(): ITask[] {
    const currentUserId = this.authService.currentUser()?.id;

    return this.taskService.tasks().filter(task => {
      let matchedTitle = task.title.toLowerCase().includes(this.FilterTitle.toLowerCase());
      let matchedStatus = this.FilterStatus ? task.status === this.FilterStatus : true;
      let matchedUser = this.showOnlyMyTasks 
      ? String(task.assignedTo) === String(currentUserId) : true;
      return matchedTitle && matchedStatus && matchedUser;
    });
  }
  onStatusChange(taskId: string, newStatus: string) {
    this.taskService.updateTask(taskId, { status: newStatus });
  }

  isOwnTask(task: ITask): boolean {
    const currentUserId = this.authService.currentUser()?.id;
    return String(task.assignedTo) === String(currentUserId);
  }

}
