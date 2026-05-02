import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RandomQuoteGeneratorComponent } from './random-quote-generator/random-quote-generator';
import { TaskCardList } from './task-card-list/task-card-list';
import { UserTable } from "./user-table/user-table";
import { TaskTable } from "./task-table/task-table";
@Component({
  selector: 'app-root',
  imports: [FormsModule, RandomQuoteGeneratorComponent, TaskCardList, UserTable, TaskTable],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {}