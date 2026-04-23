import { Component, EventEmitter,Input, Output } from '@angular/core';
import { CommonModule } from '@angular/forms';

@Component({
  selector: 'app-status-badge',
  imports: [CommonModule],
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.scss',
})
export class StatusBadge {}
