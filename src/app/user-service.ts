import { Injectable, signal } from '@angular/core';
import { IUser } from './user.interface';
import { UserApiService } from './user-api-service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users = signal<IUser[]>([]);

  constructor(private userApiService: UserApiService) {}
  loadUsers() : void {
    this.userApiService.getAllUsers().subscribe((data) => {
      this.users.set(data);
    });
  }
  
  deleteUser(userId: string): void {
    this.userApiService.deleteUser(userId).subscribe(() => {
      this.users.update((users) => users.filter((user) => user.id !== userId));
    });
  }
}
