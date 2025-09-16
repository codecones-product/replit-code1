import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DashboardService } from '../services/dashboard.service';
import { QuickAction } from '../models/dashboard.model';

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-card class="w-full bg-white rounded-xl h-[317px]">
      <mat-card-content class="p-5">
        <h2 class="font-medium text-gray-900 text-lg mb-6">
          Quick Actions
        </h2>

        <div class="space-y-4">
          <div
            *ngFor="let item of quickActions; trackBy: trackById"
            class="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group"
            (click)="handleActionClick(item)"
            [attr.data-testid]="'quick-action-' + item.id"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center" [ngClass]="getIconBackgroundClass(item.color)">
                <mat-icon class="w-5 h-5" [ngClass]="getIconColorClass(item.color)">
                  {{ item.icon }}
                </mat-icon>
              </div>
              <div>
                <h3 class="font-medium text-gray-900 text-sm">
                  {{ item.title }}
                </h3>
                <p class="font-normal text-gray-400 text-xs mt-1">
                  {{ item.description }}
                </p>
              </div>
            </div>
            <mat-icon class="w-4 h-4 text-gray-400 group-hover:text-gray-900 transition-colors">
              chevron_right
            </mat-icon>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class QuickActionsComponent implements OnInit {
  quickActions: QuickAction[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getQuickActions().subscribe({
      next: (actions) => {
        this.quickActions = actions;
      },
      error: (error) => {
        console.error('Error loading quick actions:', error);
      }
    });
  }

  handleActionClick(action: QuickAction): void {
    action.action();
  }

  getIconBackgroundClass(color: string): string {
    const colorMap: { [key: string]: string } = {
      'primary': 'bg-blue-50',
      'accent': 'bg-green-50', 
      'warn': 'bg-orange-50'
    };
    return colorMap[color] || 'bg-gray-50';
  }

  getIconColorClass(color: string): string {
    const colorMap: { [key: string]: string } = {
      'primary': 'text-blue-600',
      'accent': 'text-green-600',
      'warn': 'text-orange-600'
    };
    return colorMap[color] || 'text-gray-600';
  }

  trackById(index: number, item: QuickAction): string {
    return item.id;
  }
}