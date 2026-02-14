import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth/auth.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
  <div class="min-h-screen flex items-center justify-center p-6">
    <div class="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-sm">
      <div class="p-6 border-b border-slate-200">
        <h1 class="text-xl font-semibold">Sign in</h1>
        <p class="text-sm text-slate-500 mt-1">Use demo users: admin/admin, owner/owner, reviewer/reviewer, auditor/auditor</p>
      </div>
      <div class="p-6 space-y-4">
        <div>
          <label class="text-sm font-medium">Username</label>
          <input class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="username" />
        </div>
        <div>
          <label class="text-sm font-medium">Password</label>
          <input type="password" class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="password" />
        </div>

        <button (click)="doLogin()" class="w-full px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800">Login</button>
        <p *ngIf="error" class="text-sm text-red-600">{{ error }}</p>
      </div>
    </div>
  </div>
  `
})
export class LoginPage {
  username='admin';
  password='admin';
  error: string | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  doLogin(){
    this.error = null;
    this.auth.login(this.username, this.password).subscribe({
      next: r => { this.auth.setToken(r.accessToken); this.router.navigateByUrl('/dashboard'); },
      error: () => this.error = 'Invalid credentials or backend not running.'
    });
  }
}
