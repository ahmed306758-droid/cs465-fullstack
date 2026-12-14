import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private auth = inject(AuthenticationService);
  private router = inject(Router);

  credentials = {
    email: '',
    password: ''
  };

  errorMessage = signal('');
  loading = signal(false);

  onSubmit(): void {
    this.errorMessage.set('');

    if (!this.credentials.email || !this.credentials.password) {
      this.errorMessage.set('Please enter your email and password.');
      return;
    }

    this.loading.set(true);

    this.auth.login(this.credentials).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/list-trips']);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(
          err.error?.message || 'Login failed. Please try again.'
        );
      }
    });
  }
}
