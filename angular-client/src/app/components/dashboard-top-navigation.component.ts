import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-dashboard-top-navigation',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  template: `
    <header class="flex w-full h-[70px] items-center justify-between px-7 py-3.5 bg-white border-r border-b border-gray-200">
      <div class="flex items-center">
        <h1 class="font-semibold text-blue-600 text-xl">
          Welcome
        </h1>
      </div>

      <div class="flex items-center gap-3">
        <!-- Notification button -->
        <button 
          mat-icon-button 
          class="h-8 w-8"
          data-testid="button-notifications"
        >
          <mat-icon class="h-5 w-5 text-gray-600">notifications</mat-icon>
        </button>

        <!-- User avatar -->
        <div class="h-10 w-10 rounded-full bg-gray-300 overflow-hidden">
          <img
            src="/figmaAssets/photo-1568602471122-7832951cc4c5.png"
            alt="William Adam"
            class="w-full h-full object-cover"
            onerror="this.style.display='none'"
          />
        </div>

        <!-- User menu -->
        <button 
          mat-button 
          [matMenuTriggerFor]="userMenu" 
          class="h-auto gap-2.5"
          data-testid="button-user-menu"
        >
          <span class="font-medium text-gray-900 text-sm">
            William Adam
          </span>
          <mat-icon class="h-4 w-4 text-gray-600">keyboard_arrow_down</mat-icon>
        </button>

        <mat-menu #userMenu="matMenu">
          <button mat-menu-item>
            <mat-icon>person</mat-icon>
            <span>Profile</span>
          </button>
          <button mat-menu-item>
            <mat-icon>settings</mat-icon>
            <span>Settings</span>
          </button>
          <mat-divider></mat-divider>
          <button mat-menu-item>
            <mat-icon>logout</mat-icon>
            <span>Logout</span>
          </button>
        </mat-menu>
      </div>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class DashboardTopNavigationComponent {
  // Component logic can be added here for user interactions
}