import { Component, EventEmitter,Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-status-badge',
  imports: [CommonModule, FormsModule],
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.scss',
})
export class StatusBadge {
  @Input() status: string = '';
  @Output() statusChange: EventEmitter<string> = new EventEmitter<string>();

  statusOptions = ['To Do', 'In Progress', 'Done'];

  changeStatus(newStatus: string) {
    this.status = newStatus;
    this.statusChange.emit(newStatus);
  }
  get badgeClass(): string {
    if (this.status === 'To Do') {
      return 'grey';
    } else if (this.status === 'In Progress') {
      return 'blue';
    } else if (this.status === 'Done') {
      return 'green';
    }
    return '';
  }
}
