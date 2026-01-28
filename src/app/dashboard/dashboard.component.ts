import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface DashUser {
  id?: number | string;
  name?: string;
  email?: string;
  age?: number;
  [k: string]: any;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule], // for *ngIf / ng-template
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: DashUser | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Read one-time payload and remove it
    const raw = sessionStorage.getItem('dash_user');
    if (raw) {
      try {
        this.user = JSON.parse(raw) as DashUser;
      } catch {
        this.user = null;
      }
      sessionStorage.removeItem('dash_user'); // one-time copy
    } else {
      this.user = null;
      // Optional: redirect if no data (e.g., refresh)
      // this.router.navigate(['/Login']);
    }
  }

  logout(): void {
    sessionStorage.clear(); // clears is_logged_in and everything else
    this.router.navigate(['/Login']);
  }
}