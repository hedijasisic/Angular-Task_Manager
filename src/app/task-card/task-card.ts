import { Component, Input, Output, EventEmitter} from '@angular/core';
import { StatusBadge } from '../status-badge/status-badge';
@Component({
  selector: 'app-task-card',
  imports: [StatusBadge],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
})
export class TaskCard {
  @Input() taskId: string = '';
  @Input() taskTitle: string = '';
  @Input() projectName: string = '';
  @Input() dueDate: string = '';
  @Input() statusRightNow: string = '';

  @Output() statusChange: EventEmitter<string> = new EventEmitter<string>();


  statusChanged(newStatus: string) {
    this.statusRightNow = newStatus;
    this.statusChange.emit(newStatus);
  }
}
