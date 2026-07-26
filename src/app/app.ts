import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavBar } from './nav-bar/nav-bar';
import { filter } from 'rxjs';
@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, NavBar],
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