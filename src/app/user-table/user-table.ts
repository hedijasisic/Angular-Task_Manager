import { identifierName } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../user-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-table',
  imports: [CommonModule, RouterLink],
  templateUrl: './user-table.html',
  styleUrl: './user-table.scss',
})
export class UserTable implements OnInit {
  constructor(public userService: UserService) {}
  ngOnInit(): void {
    this.userService.loadUsers();
  }
  onDeleteUser(userId: string): void {
    this.userService.deleteUser(userId);
  }






}
