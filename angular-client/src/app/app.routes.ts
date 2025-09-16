import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    title: 'Dashboard - Admin Panel'
  },
  {
    path: 'analytics',
    loadComponent: () => import('./pages/analytics.component').then(m => m.AnalyticsComponent),
    title: 'Analytics - Admin Panel'
  },
  {
    path: 'not-found',
    loadComponent: () => import('./pages/not-found.component').then(m => m.NotFoundComponent),
    title: 'Page Not Found - Admin Panel'
  },
  {
    path: '**',
    redirectTo: 'not-found'
  }
];
