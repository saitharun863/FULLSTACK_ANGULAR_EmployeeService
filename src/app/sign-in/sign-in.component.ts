import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../Service/employee.service';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent {
  Email = '';
  Password = '';
  isSubmitting = false;

  constructor(
    private MyRouter: Router,
    private ObjEmpSer: EmployeeService
  ) {}

  onSubmit() {
    const data = { email: this.Email, password: this.Password };
    this.isSubmitting = true;

    this.ObjEmpSer.Login(data).subscribe({
      next: (res) => {
        console.log('Login success:', res);

        // ✅ No tokens. Use sessionStorage directly:
        // Set boolean flag
        sessionStorage.setItem('is_logged_in', JSON.stringify(true));

        // Save one-time dashboard payload
        // Your logs showed res.emp; if your API returns res.user in some cases, handle both:
        const user = res?.emp ?? res?.user ?? null;
        if (user) {
          sessionStorage.setItem('dash_user', JSON.stringify(user));
        } else {
          sessionStorage.removeItem('dash_user');
        }

        // Go to Dashboard/Home
        this.MyRouter.navigate(['/Home']);
      },
      error: (err) => {
        console.error('Login failed:', err);
        // TODO: show a friendly message to user
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }
}
