import { Component, EventEmitter,Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {Status} from '../services/status';
@Component({
  selector: 'app-status-badge',
  imports: [CommonModule, FormsModule],
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.scss',
})
export class StatusBadge {
  @Input() status: string = '';
  @Output() statusChange: EventEmitter<string> = new EventEmitter<string>();

  constructor(public statusService: Status) {}

  get statusOptions() {
    return this.statusService.statusOptions;
  }
  get badgeClass() {
    return this.statusService.getbadgeClass(this.status);
  }
  changeStatus(newStatus: string) {
    this.status = newStatus;
    this.statusChange.emit(newStatus);
  }
}
