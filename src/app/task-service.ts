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

  updateTask(taskId: string, updatedTask: Partial<ITask>): void {
    const currentTask = this.tasks().find((task) => task.id === taskId);
    if (!currentTask) return;

    const taskToUpdate = { ...currentTask, ...updatedTask };
    this.taskApiService.updateTask(taskId, taskToUpdate).subscribe((updated) => {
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

  createTask(task: Partial<ITask>, onSuccess?: () => void): void {
    this.taskApiService.createTask(task as ITask).subscribe((created) => {
      this.tasks.update((tasks) => [...tasks, created]);
      onSuccess?.();
    });
  }
}