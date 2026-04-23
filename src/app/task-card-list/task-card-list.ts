import { Component } from '@angular/core';

interface ITask {
"id": string; // "1", "2", "3"...
"title": string; // naziv taska
"projectName": string; // naziv projekta kojem task pripada
"assignedTo": string; // ID korisnika kojem je task dodijeljen
"status": string; // "To Do", "In Progress", "Done"
"dueDate": string; // rok za završetak taska, npr. "2025-06-15"
}

@Component({
  selector: 'app-task-card-list',
  imports: [],
  templateUrl: './task-card-list.html',
  styleUrl: './task-card-list.scss',
})
export class TaskCardList {
  newTask: ITask = {
    id: number = 0,
    title: '',
    projectName: '',
    assignedTo: '',
    status: string[] = ['To Do', 'In Progress', 'Done'],
    dueDate: ''
  };

  addTask() {
    this.newTask.push {
      id: this.newTask.id+1;
      title: this.newTask.title;
      projectName: this.newTask.projectName;
      assignedTo: this.newTask.assignedTo;
      status: this.newTask.status;
      dueDate: this.newTask.dueDate;
    }
  }
  selectStatus(event: Event) {
    this.newTask.status = (event.target as HTMLSelectElement).value;
  }
}
