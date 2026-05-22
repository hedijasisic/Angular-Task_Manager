import { Injectable, signal } from '@angular/core';
import { ITask } from './task.interface';
import { TaskApiService } from './task-api-service';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  tasks = signal<ITask[]>([]);

  constructor(private taskApiService: TaskApiService) {}
  loadTasks() : void {
    this.taskApiService.getAllTasks().subscribe((data) => {
      this.tasks.set(data);
    });
  }
  createTask(task: ITask): void {
    this.taskApiService.createTask(task).subscribe((newTask) => {
      this.tasks.update((tasks) => [...tasks, newTask]);
    });
  }

  updateTask(taskId: string, updatedTask: ITask): void {
    this.taskApiService.updateTask(taskId, updatedTask).subscribe((updated) => {
      this.tasks.update((tasks) =>
        tasks.map((task) => (task.id === taskId ? updated : task))
      );
    });
  }
  deleteTask(taskId: string): void {
    this.taskApiService.deleteTask(taskId).subscribe(() => {
      this.tasks.update((tasks) => tasks.filter((task) => task.id !== taskId));
    });
  }
}
