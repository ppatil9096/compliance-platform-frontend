import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly key = 'cp_token';
  token = signal<string | null>(localStorage.getItem(this.key));

  constructor(private http: HttpClient, private router: Router) {}

  isLoggedIn(): boolean { return !!this.token(); }

  login(username: string, password: string) {
    return this.http.post<LoginResponse>('/api/auth/login', { username, password });
  }

  setToken(t: string) {
    localStorage.setItem(this.key, t);
    this.token.set(t);
  }

  logout() {
    localStorage.removeItem(this.key);
    this.token.set(null);
    this.router.navigateByUrl('/login');
  }
}
