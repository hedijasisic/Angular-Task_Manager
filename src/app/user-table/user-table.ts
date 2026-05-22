import { identifierName } from '@angular/compiler';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../user-service';

@Component({
  selector: 'app-user-table',
  imports: [CommonModule],
  templateUrl: './user-table.html',
  styleUrl: './user-table.scss',
})
export class UserTable {
  constructor(public userService: UserService) {}
  ngOnInit(): void {
    this.userService.loadUsers();
  }
  onDeleteUser(userId: string): void {
    this.userService.deleteUser(userId);
  }






}
