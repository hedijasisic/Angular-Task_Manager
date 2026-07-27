import { Component, Input, Output, EventEmitter} from '@angular/core';
import { StatusBadge } from '../status-badge/status-badge';
import { ITask } from '../task.interface';
import { CommonModule, DatePipe } from '@angular/common';
@Component({
  selector: 'app-task-card',
  imports: [StatusBadge, CommonModule, DatePipe],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
})
export class TaskCard {
  @Input() task! : ITask;
  @Input() isOwnTask : boolean = true;
  @Output() statusChange: EventEmitter<string> = new EventEmitter<string>();


  statusChanged(newStatus: string) {
    this.task.status = newStatus;
    this.statusChange.emit(newStatus);
  }
}
