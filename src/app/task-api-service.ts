import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ITask } from './task.interface';

@Injectable({
  providedIn: 'root',
})
export class TaskApiService {
  private apiUrl = 'https://6a105d64d2a985707036b40a.mockapi.io/api/v1';
  
  constructor(private http: HttpClient) {}
  getAllTasks(): Observable<ITask[]> {
    return this.http.get<ITask[]>(`${this.apiUrl}/tasks`);
  }

  createTask(task: ITask): Observable<ITask> {
    return this.http.post<ITask>(`${this.apiUrl}/tasks`, task);
  }
  
  updateTask(taskId: string, updatedTask: ITask): Observable<ITask> {
    return this.http.put<ITask>(`${this.apiUrl}/tasks/${taskId}`, updatedTask);
  }

  deleteTask(taskId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/tasks/${taskId}`);
  }
}
