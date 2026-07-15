import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { TaskService } from '../task-service';
import { UserService } from '../user-service';
import { ITask } from '../task.interface';
import { NotPastDateDirective } from '../not-past-date.directive';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, NotPastDateDirective],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss'
})
export class TaskForm implements OnInit {
  title = '';
  projectName = '';
  assignedTo = '';
  status = '';
  dueDate = '';

  statusOptions = ['To Do', 'In Progress', 'Done'];
  submitSuccess = false;

  constructor(
    protected userService: UserService,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    this.userService.loadUsers();
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    const newTask: Partial<ITask> = {
      title: this.title,
      projectName: this.projectName,
      assignedTo: this.assignedTo,
      status: this.status,
      dueDate: this.dueDate,
    };

    this.taskService.createTask(newTask, () => {
      this.submitSuccess = true;
      form.resetForm();
    });
  }
}