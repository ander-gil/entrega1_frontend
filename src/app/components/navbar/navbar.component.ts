import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="navbar-container">
        <div class="navbar-brand">
          <a routerLink="/" class="brand-link">
            <h2>TechSolutions</h2>
          </a>
        </div>

        <button
          class="mobile-menu-btn"
          [class.active]="mobileMenuOpen()"
          (click)="toggleMobileMenu()">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div class="navbar-menu" [class.active]="mobileMenuOpen()">
          <ul class="navbar-nav">
            <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Inicio</a></li>
            <li><a routerLink="/services" routerLinkActive="active">Servicios</a></li>
            @if (authService.isAuthenticated()) {
              <li><a routerLink="/admin" routerLinkActive="active">Admin</a></li>
              <li><button class="btn-logout" (click)="logout()">Cerrar Sesión</button></li>
            } @else {
              <li><a routerLink="/login" routerLinkActive="active">Login</a></li>
            }
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: #1a1a2e;
      padding: 1rem 0;
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 1000;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .navbar-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 2rem;
    }

    .navbar-brand .brand-link {
      color: #00d4aa;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .navbar-brand h2 {
      margin: 0;
      font-weight: 700;
    }

    .mobile-menu-btn {
      display: none;
      flex-direction: column;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
    }

    .mobile-menu-btn span {
      width: 25px;
      height: 3px;
      background: #00d4aa;
      margin: 3px 0;
      transition: 0.3s;
      transform-origin: center;
    }

    .mobile-menu-btn.active span:nth-child(1) {
      transform: rotate(45deg) translate(6px, 6px);
    }

    .mobile-menu-btn.active span:nth-child(2) {
      opacity: 0;
    }

    .mobile-menu-btn.active span:nth-child(3) {
      transform: rotate(-45deg) translate(6px, -6px);
    }

    .navbar-nav {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 2rem;
      align-items: center;
    }

    .navbar-nav a {
      color: #ffffff;
      text-decoration: none;
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: 5px;
      transition: all 0.3s ease;
    }

    .navbar-nav a:hover,
    .navbar-nav a.active {
      background: #00d4aa;
      color: #1a1a2e;
    }

    .btn-logout {
      background: #ff4757;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 500;
      transition: background 0.3s ease;
    }

    .btn-logout:hover {
      background: #ff3838;
    }

    @media (max-width: 768px) {
      .mobile-menu-btn {
        display: flex;
      }

      .navbar-menu {
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: #1a1a2e;
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      }

      .navbar-menu.active {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
      }

      .navbar-nav {
        flex-direction: column;
        padding: 2rem;
        gap: 1rem;
      }

      .navbar-nav li {
        width: 100%;
      }

      .navbar-nav a,
      .btn-logout {
        display: block;
        width: 100%;
        text-align: center;
      }
    }
  `]
})
export class NavbarComponent {
  mobileMenuOpen = signal(false);

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(value => !value);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
    this.mobileMenuOpen.set(false);
  }
}