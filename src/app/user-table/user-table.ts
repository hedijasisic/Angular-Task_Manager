import { identifierName } from '@angular/compiler';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IUser } from '../user.interface';

@Component({
  selector: 'app-user-table',
  imports: [CommonModule],
  templateUrl: './user-table.html',
  styleUrl: './user-table.scss',
})
export class UserTable {
  Users: IUser[] = [
    {id: '1', name: 'Hedija', email: 'hedija@gmail.com', role: 'Admin', password: 'hedija123'},
    {id: '2', name: 'Merima', email: 'merima@gmail.com', role: 'Regular', password: 'merima123'},
    {id: '3', name: 'Faris', email: 'faris@gmail.com', role: 'Regular', password: 'faris123'},
    {id: '4', name: 'Lejana', email: 'lejana@gmail.com', role: 'Regular', password: 'lejana123'},
  ]






}
