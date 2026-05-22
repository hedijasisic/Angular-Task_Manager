import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IUser } from './user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserApiService {
  private apiUrl = 'https://6a105d64d2a985707036b40a.mockapi.io/api/v1';
  
  constructor(private http: HttpClient) {}
  
  getAllUsers(): Observable<IUser[]> {
    return this.http.get<IUser[]>(`${this.apiUrl}/users`);
  }

  createUser(user: IUser): Observable<IUser> {
    return this.http.post<IUser>(`${this.apiUrl}/users`, user);
  }
  
  updateUser(userId: string, updatedUser: IUser): Observable<IUser> {
    return this.http.put<IUser>(`${this.apiUrl}/users/${userId}`, updatedUser);
  }
  
  deleteUser(userId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${userId}`);
  }
}
