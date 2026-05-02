import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Status {
  statusOptions = ['To Do', 'In Progress', 'Done'];

  getbadgeClass(status: string): string {
    if (status === 'To Do') {
      return 'grey';
    } else if (status === 'In Progress') {
      return 'blue';
    } else if (status === 'Done') {
      return 'green';
    }
    return '';
  }
}
