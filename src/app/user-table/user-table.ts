import { identifierName } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../user-service';
import { RouterLink } from '@angular/router';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-user-table',
  imports: [CommonModule, RouterLink, ConfirmDialog],
  templateUrl: './user-table.html',
  styleUrl: './user-table.scss',
})
export class UserTable implements OnInit {
  constructor(public userService: UserService) {}

  showConfirmDialog = false;
  userIdToDelete: string | null = null;

  ngOnInit(): void {
    this.userService.loadUsers();
  }
  onDeleteUser(userId: string): void {
    this.userService.deleteUser(userId);
    this.showConfirmDialog = true;
  }
  onConfirmDelete(): void {
    if (this.userIdToDelete) {
      this.userService.deleteUser(this.userIdToDelete);
    }
    this.showConfirmDialog = false;
    this.userIdToDelete = null;
  }

  onCancelDelete(): void {
    this.showConfirmDialog = false;
    this.userIdToDelete = null;
  }




}
