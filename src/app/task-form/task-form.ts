import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { TaskService } from '../task-service';
import { UserService } from '../user-service';
import { ITask } from '../task.interface';
import { NotPastDateDirective } from '../not-past-date.directive';
import { ActivatedRoute, Router } from '@angular/router';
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

  isEditMode = false;
  taskId: string | null = null;

  constructor(
    protected userService: UserService,
    private taskService: TaskService,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.userService.loadUsers();

    this.taskId = this.route.snapshot.paramMap.get('id');

    if (this.taskId) {
      this.isEditMode = true;

      if (this.taskService.tasks().length === 0) {
        this.taskService.loadTasks();
      }

      const existingTask = this.taskService.tasks().find((task) => task.id === this.taskId);

      if (existingTask) {
        this.fillForm(existingTask);
      } else {
        this.taskService.loadTasks();
        setTimeout(() => {
          const task = this.taskService.tasks().find((t) => t.id === this.taskId);
          if (task) this.fillForm(task);
        }, 500);
      }
    }
  }

  private fillForm(task: ITask): void {
    this.title = task.title;
    this.projectName = task.projectName;
    this.assignedTo = task.assignedTo;
    this.status = task.status;
    this.dueDate = typeof task.dueDate === 'string' ? task.dueDate.split('T')[0] : '';
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    const taskData: Partial<ITask> = {
      title: this.title,
      projectName: this.projectName,
      assignedTo: this.assignedTo,
      status: this.status,
      dueDate: this.dueDate,
    };
if (this.isEditMode && this.taskId) {
      this.taskService.updateTask(this.taskId, taskData);
      this.router.navigate(['/admin/tasks']);
    } else {
      this.taskService.createTask(taskData, () => {
        this.submitSuccess = true;
        form.resetForm();
      });
    }
  }

  onCancel(): void {
    this.location.back();
  }
}