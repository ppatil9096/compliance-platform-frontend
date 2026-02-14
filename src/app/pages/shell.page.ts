import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth/auth.service';

@Component({
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
  <div class="min-h-screen flex">
    <aside class="w-64 bg-white border-r border-slate-200">
      <div class="p-4">
        <div class="text-lg font-semibold">Compliance Platform</div>
        <div class="text-xs text-slate-500">Manufacturing SME Pack</div>
      </div>

      <nav class="px-2 space-y-1">
        <a routerLink="/dashboard" routerLinkActive="bg-slate-100" class="block px-3 py-2 rounded text-sm hover:bg-slate-50">Dashboard</a>
        <a routerLink="/templates" routerLinkActive="bg-slate-100" class="block px-3 py-2 rounded text-sm hover:bg-slate-50">Templates</a>
        <a routerLink="/items" routerLinkActive="bg-slate-100" class="block px-3 py-2 rounded text-sm hover:bg-slate-50">Compliance Items</a>
        <a routerLink="/notifications" routerLinkActive="bg-slate-100" class="block px-3 py-2 rounded text-sm hover:bg-slate-50">Notifications</a>
        <a routerLink="/audit" routerLinkActive="bg-slate-100" class="block px-3 py-2 rounded text-sm hover:bg-slate-50">Audit</a>
      </nav>

      <div class="p-4">
        <button (click)="logout()" class="w-full text-sm px-3 py-2 rounded bg-slate-900 text-white hover:bg-slate-800">Logout</button>
      </div>
    </aside>

    <main class="flex-1">
      <header class="bg-white border-b border-slate-200 px-6 py-4">
        <div class="text-sm text-slate-500">Local-first • H2 + Local Storage</div>
      </header>
      <div class="p-6">
        <router-outlet></router-outlet>
      </div>
    </main>
  </div>
  `
})
export class ShellPage {
  constructor(private auth: AuthService) {}
  logout(){ this.auth.logout(); }
}
