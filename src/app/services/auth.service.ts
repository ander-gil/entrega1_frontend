import { Injectable, signal, Inject, PLATFORM_ID, afterNextRender } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { User, LoginRequest } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSignal = signal<boolean>(false);
  public isAuthenticated = this.isAuthenticatedSignal.asReadonly();

  private currentUserSignal = signal<User | null>(null);
  public currentUser = this.currentUserSignal.asReadonly();

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(() => {
        this.checkAuthStatus();
      });
    }
  }

  private checkAuthStatus(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      const token = localStorage.getItem('auth_token');
      const userData = localStorage.getItem('user_data');

      if (token && userData) {
        this.isAuthenticatedSignal.set(true);
        this.currentUserSignal.set(JSON.parse(userData));
      }
    } catch (error) {
      console.warn('Error accessing localStorage:', error);
    }
  }

  login(credentials: LoginRequest): Observable<boolean> {
    return this.http.get<User[]>('/assets/data/users.json').pipe(
      map(users => {
        const user = users.find(u =>
          u.username === credentials.username &&
          u.password === credentials.password
        );

        if (user) {
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('auth_token', 'mock-jwt-token');
            localStorage.setItem('user_data', JSON.stringify(user));
          }
          this.isAuthenticatedSignal.set(true);
          this.currentUserSignal.set(user);
          return true;
        }
        return false;
      })
    );
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
    }
    this.isAuthenticatedSignal.set(false);
    this.currentUserSignal.set(null);
  }
}