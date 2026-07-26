import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RandomQuoteGeneratorComponent } from './random-quote-generator/random-quote-generator';
import { TaskCardList } from './task-card-list/task-card-list';
import { UserTable } from "./user-table/user-table";
import { TaskTable } from "./task-table/task-table";
import { TaskForm } from './task-form/task-form';
import { UserForm } from './user-form/user-form';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavBar } from './nav-bar/nav-bar';
import { filter } from 'rxjs';
@Component({
  selector: 'app-root',
  imports: [FormsModule, RandomQuoteGeneratorComponent, TaskCardList, UserTable, TaskTable, TaskForm, UserForm, RouterOutlet, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
   showNavBar = true;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.showNavBar = !(event as NavigationEnd).urlAfterRedirects.includes('/login');
      });
  }
}