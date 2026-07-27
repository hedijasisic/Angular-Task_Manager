import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { UserService } from '../user-service';
import { IUser } from '../user.interface';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss'
})
export class UserForm implements OnInit {
  name = '';
  email = '';
  password = '';
  role = '';

  originalPassword = '';

  roleOptions = ['Admin', 'Regular user'];
  submitSuccess = false;

   isEditMode = false;
  userId: string | null = null;

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id');

    if (this.userId) {
      this.isEditMode = true;

      if (this.userService.users().length === 0) {
        this.userService.loadUsers();
      }

      const existingUser = this.userService.users().find((user) => user.id === this.userId);

      if (existingUser) {
        this.fillForm(existingUser);
      } else {
        this.userService.loadUsers();
        setTimeout(() => { 
          const user = this.userService.users().find((u) => u.id === this.userId);
          if (user) this.fillForm(user);
        }, 500);
      }
    }
  }

  private fillForm(user: IUser): void {
    this.name = user.name;
    this.email = user.email;
    this.originalPassword = user.password;
    this.role = user.role;
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    const userData: Partial<IUser> = {
      name: this.name,
      email: this.email,
      password: this.isEditMode ? this.originalPassword : this.password,
      role: this.role,
    };

    if (this.isEditMode && this.userId) {
      this.userService.updateUser(this.userId, userData);
      this.router.navigate(['/admin/users']);
    } else {
      this.userService.createUser(userData, () => {
        this.submitSuccess = true;
        form.resetForm();
      });
    }
  }

  onCancel(): void {
    this.location.back();
  }
}