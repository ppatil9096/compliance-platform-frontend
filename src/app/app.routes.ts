import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login.page').then(m => m.LoginPage) },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/shell.page').then(m => m.ShellPage),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', loadComponent: () => import('./pages/dashboard.page').then(m => m.DashboardPage) },
      { path: 'templates', loadComponent: () => import('./pages/templates.page').then(m => m.TemplatesPage) },
      { path: 'items', loadComponent: () => import('./pages/items.page').then(m => m.ItemsPage) },
      { path: 'items/:id', loadComponent: () => import('./pages/item-detail.page').then(m => m.ItemDetailPage) },
      { path: 'notifications', loadComponent: () => import('./pages/notifications.page').then(m => m.NotificationsPage) },
      { path: 'audit', loadComponent: () => import('./pages/audit.page').then(m => m.AuditPage) }
    ]
  },
  { path: '**', redirectTo: '' }
];
