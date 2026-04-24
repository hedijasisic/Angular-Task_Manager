import { Component } from '@angular/core';
import { TaskCard } from '../task-card/task-card';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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
  imports: [TaskCard, CommonModule, FormsModule],
  templateUrl: './task-card-list.html',
  styleUrl: './task-card-list.scss',
})
export class TaskCardList {

  FilterTitle : string = '';
  FilterStatus : string = '';
  tasks: ITask[] = [
    {
      id: '1',
      title: 'Napraviti bazu podataka',
      projectName: 'Projekt A',
      assignedTo: 'user_1',
      status: 'To Do',
      dueDate: '15.5.2026'
    },
    {
      id: '2',
      title: 'Napisati FastAPI backend',
      projectName: 'Projekt B',
      assignedTo: 'user_2',
      status: 'In Progress',
      dueDate: '20.5.2026'
    },
    {
      id: '3',
      title: 'Dizajnirati frontend',
      projectName: 'Projekt C',
      assignedTo: 'user_3',
      status: 'Done',
      dueDate: '25.5.2026'
    }
  ];

  get filteredTasks(): ITask[] {
    return this.tasks.filter ( task => {
      let matchedTitle: boolean;
      let matchedStatus: boolean;

      matchedTitle = task.title.toLowerCase().includes(this.FilterTitle.toLowerCase());
      if (this.FilterStatus) {
        matchedStatus = task.status === this.FilterStatus;
      } else {
        matchedStatus = true;
      }
      return matchedTitle && matchedStatus;
    });
  }

  StatusChanged(taskId: string, newStatus: string) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.status = newStatus;
    }
  }

}
