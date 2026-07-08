import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private readonly TOKEN_KEY = 'ftn_session_token';
  private readonly USER_KEY = 'ftn_session_user';

  isLoggedIn = signal<boolean>(false);
  currentUser = signal<any>(null);

  constructor() {
    this.loadSession();
  }

  private loadSession() {
    const token = localStorage.getItem(this.TOKEN_KEY);
    const userJson = localStorage.getItem(this.USER_KEY);
    if (token && userJson) {
      this.isLoggedIn.set(true);
      try {
        this.currentUser.set(JSON.parse(userJson));
      } catch (e) {
        this.clearSession();
      }
    }
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<any>('http://localhost:8080/api/auth/login', credentials).pipe(
      tap(res => {
        localStorage.setItem(this.TOKEN_KEY, res.token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(res));
        this.isLoggedIn.set(true);
        this.currentUser.set(res);
      })
    );
  }

  logout(): Observable<any> {
    const clear = () => {
      this.clearSession();
      this.router.navigate(['/landing']);
    };

    return this.http.post('http://localhost:8080/api/auth/logout', {}).pipe(
      tap({
        next: clear,
        error: clear
      })
    );
  }

  checkSession(): Observable<boolean> {
    const token = this.getToken();
    if (!token) {
      this.clearSession();
      return of(false);
    }

    return this.http.get<any>('http://localhost:8080/api/auth/me').pipe(
      tap({
        next: (user) => {
          this.isLoggedIn.set(true);
          this.currentUser.set(user);
        },
        error: () => {
          this.clearSession();
        }
      }),
      tap({
        next: () => true,
        error: () => false
      })
    );
  }

  private clearSession() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.isLoggedIn.set(false);
    this.currentUser.set(null);
  }
}
