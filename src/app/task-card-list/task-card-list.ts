import { Component, OnInit } from '@angular/core';
import { TaskCard } from '../task-card/task-card';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ITask } from '../task.interface';
import { TaskService } from '../task-service';

@Component({
  selector: 'app-task-card-list',
  imports: [TaskCard, CommonModule, FormsModule],
  templateUrl: './task-card-list.html',
  styleUrl: './task-card-list.scss',
})
export class TaskCardList implements OnInit {

  FilterTitle : string = '';
  FilterStatus : string = '';

  constructor(public taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.loadTasks();
  }


  get filteredTasks(): ITask[] {
    return this.taskService.tasks().filter(task => {
      let matchedTitle = task.title.toLowerCase().includes(this.FilterTitle.toLowerCase());
      let matchedStatus = this.FilterStatus ? task.status === this.FilterStatus : true;
      return matchedTitle && matchedStatus;
    });
  }

  onStatusChange(taskId: string, newStatus: string) {
    const task = this.taskService.tasks().find(t => t.id === taskId);
    if (task) {
      const updatedTask = { ...task, status: newStatus };
      this.taskService.updateTask(taskId, updatedTask);
    }
  }

}
