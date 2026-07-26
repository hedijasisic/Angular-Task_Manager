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
  updateUser(userId: string, updatedUser: Partial<IUser>): void {
  const currentUser = this.users().find((user) => user.id === userId);
  if (!currentUser) return;

  const userToUpdate = { ...currentUser, ...updatedUser };
  this.userApiService.updateUser(userId, userToUpdate).subscribe((updated) => {
    this.users.update((users) =>
      users.map((user) => (user.id === userId ? updated : user))
    );
  });
}
  createUser(user: Partial<IUser>, onSuccess?: () => void): void {
    this.userApiService.createUser(user as IUser).subscribe((created) => {
      this.users.update((users) => [...users, created]);
      onSuccess?.();
    });
  }
  deleteUser(userId: string): void {
    this.userApiService.deleteUser(userId).subscribe(() => {
      this.users.update((users) => users.filter((user) => user.id !== userId));
    });
  }
}
