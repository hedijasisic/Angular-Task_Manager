import { Component, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth';
import { TaskService } from '../task-service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  constructor(
    protected authService: AuthService,
    protected taskService: TaskService
  ) {}

  ngOnInit(): void {
    this.taskService.loadTasks();
  }

  myTasks = computed(() =>
    this.taskService.tasks().filter(
      (task) => task.assignedTo === this.authService.currentUser()?.id
    )
  );

  todoCount = computed(
    () => this.myTasks().filter((task) => task.status === 'To Do').length
  );

  inProgressCount = computed(
    () => this.myTasks().filter((task) => task.status === 'In Progress').length
  );

  doneCount = computed(
    () => this.myTasks().filter((task) => task.status === 'Done').length
  );
}