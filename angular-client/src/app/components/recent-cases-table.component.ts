import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { DashboardService } from '../services/dashboard.service';
import { CaseData } from '../models/dashboard.model';

@Component({
  selector: 'app-recent-cases-table',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule
  ],
  template: `
    <mat-card class="bg-white rounded-xl">
      <mat-card-content class="p-0 h-full">
        <!-- Header -->
        <div class="p-4 border-b">
          <div class="flex justify-between items-center">
            <h3 class="font-medium text-gray-700 text-sm">
              Recent Cases
            </h3>
            <button
              mat-stroked-button
              class="h-[29px] px-3 border-blue-500 text-blue-500 font-medium text-xs"
              data-testid="button-view-all-cases"
            >
              View All
            </button>
          </div>
        </div>

        <!-- Table Header -->
        <div class="bg-gray-50 h-[52px] flex items-center px-4 border-b">
          <div class="w-20 font-medium text-gray-900 text-sm">Case ID</div>
          <div class="flex-1 font-medium text-gray-900 text-sm">Title</div>
          <div class="w-24 font-medium text-gray-900 text-sm">Assignee</div>
          <div class="w-20 font-medium text-gray-900 text-sm">Priority</div>
          <div class="w-24 font-medium text-gray-900 text-sm">Date</div>
          <div class="w-24 font-medium text-gray-900 text-sm">Status</div>
          <div class="w-12"></div>
        </div>

        <!-- Table Body -->
        <div class="space-y-0">
          <div
            *ngFor="let case of recentCases(); trackBy: trackById"
            class="h-[50px] bg-white border border-gray-100 flex items-center px-4 hover:bg-gray-50 transition-colors"
            [attr.data-testid]="'case-row-' + case.id.toLowerCase()"
          >
            <!-- Case ID -->
            <div class="w-20 font-normal text-gray-900 text-xs">
              {{ case.id }}
            </div>
            
            <!-- Title -->
            <div class="flex-1 font-normal text-gray-900 text-xs truncate pr-2" [title]="case.title">
              {{ case.title }}
            </div>
            
            <!-- Assignee -->
            <div class="w-24 font-normal text-gray-900 text-xs truncate">
              {{ case.assignee }}
            </div>
            
            <!-- Priority -->
            <div class="w-20">
              <mat-chip-set>
                <mat-chip 
                  [ngClass]="getPriorityClass(case.priority)"
                  class="text-xs h-6"
                >
                  {{ case.priority }}
                </mat-chip>
              </mat-chip-set>
            </div>
            
            <!-- Date -->
            <div class="w-24 font-normal text-gray-400 text-xs">
              {{ case.date }}
            </div>
            
            <!-- Status -->
            <div class="w-24 flex items-center">
              <span 
                class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xl text-xs font-medium border-0"
                [ngClass]="getStatusClasses(case.status)"
              >
                <div class="w-1.5 h-1.5 rounded-full" [ngClass]="case.status.dotColor"></div>
                {{ case.status.name }}
              </span>
            </div>
            
            <!-- Actions -->
            <div class="w-12 flex justify-end">
              <button 
                mat-icon-button 
                class="w-5 h-5" 
                [attr.data-testid]="'button-view-case-' + case.id.toLowerCase()"
              >
                <mat-icon class="w-5 h-5 text-gray-400 hover:text-gray-900 transition-colors">
                  visibility
                </mat-icon>
              </button>
            </div>
          </div>
        </div>

        <!-- Loading state -->
        <div *ngIf="isLoading()" class="flex justify-center items-center h-32">
          <mat-icon class="animate-spin text-gray-400">refresh</mat-icon>
          <span class="ml-2 text-gray-500">Loading cases...</span>
        </div>

        <!-- Empty state -->
        <div *ngIf="!isLoading() && recentCases().length === 0" class="flex justify-center items-center h-32">
          <div class="text-center">
            <mat-icon class="text-gray-400 text-4xl mb-2">inbox</mat-icon>
            <p class="text-gray-500">No recent cases found</p>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .mat-mdc-chip {
      --mdc-chip-container-height: 24px;
    }
  `]
})
export class RecentCasesTableComponent implements OnInit {
  recentCases = signal<CaseData[]>([]);
  isLoading = signal<boolean>(false);

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadRecentCases();
  }

  private loadRecentCases(): void {
    this.isLoading.set(true);
    this.dashboardService.getRecentCases().subscribe({
      next: (cases) => {
        this.recentCases.set(cases);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading recent cases:', error);
        this.isLoading.set(false);
      }
    });
  }

  getPriorityClass(priority: string): string {
    const priorityMap: { [key: string]: string } = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-orange-100 text-orange-800',
      'Urgent': 'bg-red-100 text-red-800'
    };
    return priorityMap[priority] || 'bg-gray-100 text-gray-800';
  }

  getStatusClasses(status: any): string {
    return `${status.color} ${status.textColor}`;
  }

  trackById(index: number, item: CaseData): string {
    return item.id;
  }
}