import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5000'; // Default API URL
  
  // Signal to track login status
  readonly isLogged = signal<boolean>(this.hasToken());

  login(email: string, password: string): Observable<{ token: string; role: string }> {
    return this.http.post<{ token: string; role: string }>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(res => {
        if (res.role === 'admin') {
          localStorage.setItem('admin_token', res.token);
          localStorage.setItem('admin_email', email);
          this.isLogged.set(true);
        } else {
          throw new Error('Acceso no autorizado: Solo los administradores pueden ingresar.');
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_email');
    this.isLogged.set(false);
  }

  getToken(): string | null {
    return localStorage.getItem('admin_token');
  }

  getEmail(): string | null {
    return localStorage.getItem('admin_email');
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('admin_token');
  }
}
