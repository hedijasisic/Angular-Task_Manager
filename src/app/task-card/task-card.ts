import { Component } from '@angular/core';

@Component({
  selector: 'app-task-card',
  imports: [],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
})
export class TaskCard {
  taskName: string;
  projectName: string;
  dueDate: Date
  statusRightNow: string;

  selectBoxForStatus: string[] = ['To Do', 'In Progress', 'Done'];

  statusChanged(event: Event) {
    this.statusRightNow= (event.target as HTMLSelectElement).value;
  }
}
