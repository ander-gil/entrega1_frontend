import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = signal('');
  password = signal('');
  isLoading = signal(false);
  errorMessage = signal('');

  constructor(private router: Router) {}

  onSubmit() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    setTimeout(() => {
      if (this.username() === 'admin' && this.password() === 'admin123') {
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/admin']);
      } else {
        this.errorMessage.set('Usuario o contraseña incorrectos');
      }
      this.isLoading.set(false);
    }, 1000);
  }
}