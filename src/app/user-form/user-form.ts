import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { UserService } from '../user-service';
import { IUser } from '../user.interface';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss'
})
export class UserForm {
  name = '';
  email = '';
  password = '';
  role = '';

  roleOptions = ['Admin', 'Regular user'];
  submitSuccess = false;

  constructor(private userService: UserService) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    const newUser: Partial<IUser> = {
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role,
    };

    this.userService.createUser(newUser, () => {
      this.submitSuccess = true;
      form.resetForm();
    });
  }
}