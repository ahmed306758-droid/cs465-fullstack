import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface AuthResponse {
  token: string;
}

export interface User {
  name?: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private apiUrl = 'http://localhost:3000/api';
  private tokenKey = 'travlr-token';

  private tokenState = signal<string | null>(
    localStorage.getItem(this.tokenKey)
  );

  constructor(private http: HttpClient) {}

  public saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
    this.tokenState.set(token);
  }

  public getToken(): string | null {
    return this.tokenState();
  }

  public login(user: User): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`, user
    ).pipe(
      tap(response => this.saveToken(response.token))
    );
  }

  public register(user: User): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/register`, user
    ).pipe(
      tap(response => this.saveToken(response.token))
    );
  }

  public logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.tokenState.set(null);
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    try {
      const payload = token.split('.')[1];
      const decoded = JSON.parse(
        atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
      );

      return decoded.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }
}
