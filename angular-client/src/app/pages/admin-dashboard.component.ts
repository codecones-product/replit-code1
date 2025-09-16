import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DashboardService } from '../services/dashboard.service';
import { FilterState, FilterOption } from '../models/dashboard.model';

// Import shared components
import { WorkspacesSidebarComponent } from '../components/workspaces-sidebar.component';
import { DashboardTopNavigationComponent } from '../components/dashboard-top-navigation.component';
import { MetricCardsComponent } from '../components/metric-cards.component';
import { QuickActionsComponent } from '../components/quick-actions.component';
import { RecentCasesTableComponent } from '../components/recent-cases-table.component';
import { CasesProgressChartComponent } from '../components/cases-progress-chart.component';
import { CasesByChannelsChartComponent } from '../components/cases-by-channels-chart.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    // Shared Components
    WorkspacesSidebarComponent,
    DashboardTopNavigationComponent,
    MetricCardsComponent,
    QuickActionsComponent,
    RecentCasesTableComponent,
    CasesProgressChartComponent,
    CasesByChannelsChartComponent
  ],
  template: `
    <div class="bg-gray-100 min-h-screen w-full">
      <div class="flex">
        <!-- Sidebar -->
        <app-workspaces-sidebar></app-workspaces-sidebar>

        <!-- Main content -->
        <main class="flex-1 flex flex-col">
          <!-- Top Navigation -->
          <app-dashboard-top-navigation></app-dashboard-top-navigation>

          <!-- Dashboard Content -->
          <div class="p-6 space-y-6">
            <!-- Welcome message and filters -->
            <div class="space-y-4">
              <h2 class="font-medium text-gray-900 text-base">
                Here's what's happening with the cases today
              </h2>

              <!-- Filter Controls -->
              <div class="flex gap-4 items-center">
                <!-- Date Range Filter -->
                <mat-form-field appearance="outline" class="w-[212px]">
                  <mat-label>Select Date Range</mat-label>
                  <mat-date-range-input [rangePicker]="picker" [formGroup]="dateRangeForm">
                    <input matStartDate formControlName="start" placeholder="Start date" data-testid="input-date-start">
                    <input matEndDate formControlName="end" placeholder="End date" data-testid="input-date-end">
                  </mat-date-range-input>
                  <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
                  <mat-date-range-picker #picker></mat-date-range-picker>
                </mat-form-field>

                <!-- Workspace Filter -->
                <mat-form-field appearance="outline" class="w-[212px]">
                  <mat-label>Select Workspace</mat-label>
                  <mat-select [formControl]="workspaceControl" data-testid="select-workspace">
                    <mat-option *ngFor="let option of workspaceOptions" [value]="option.value">
                      {{ option.label }}
                    </mat-option>
                  </mat-select>
                </mat-form-field>

                <!-- Workstream Filter -->
                <mat-form-field appearance="outline" class="w-[212px]">
                  <mat-label>Select Workstream</mat-label>
                  <mat-select [formControl]="workstreamControl" data-testid="select-workstream">
                    <mat-option *ngFor="let option of workstreamOptions" [value]="option.value">
                      {{ option.label }}
                    </mat-option>
                  </mat-select>
                </mat-form-field>

                <!-- Agent Filter -->
                <mat-form-field appearance="outline" class="w-[212px]">
                  <mat-label>Select Agent</mat-label>
                  <mat-select [formControl]="agentControl" data-testid="select-agent">
                    <mat-option *ngFor="let option of agentOptions" [value]="option.value">
                      {{ option.label }}
                    </mat-option>
                  </mat-select>
                </mat-form-field>

                <!-- Apply Button -->
                <button 
                  mat-raised-button 
                  color="primary"
                  class="h-[40px] px-6 font-medium text-sm"
                  (click)="applyFilters()"
                  data-testid="button-apply-filters"
                >
                  Apply
                </button>

                <!-- Reset Button -->
                <button
                  mat-button
                  class="h-[40px] px-2 font-medium text-sm text-blue-600"
                  (click)="resetFilters()"
                  data-testid="button-reset-filters"
                >
                  <mat-icon class="mr-1">refresh</mat-icon>
                  Reset
                </button>
              </div>
            </div>

            <!-- Metrics Cards -->
            <app-metric-cards></app-metric-cards>

            <!-- Main Content Grid -->
            <div class="flex gap-6">
              <!-- Recent Cases Table -->
              <div class="flex-1">
                <app-recent-cases-table></app-recent-cases-table>
              </div>
              
              <!-- Quick Actions Sidebar -->
              <div class="w-[300px]">
                <app-quick-actions></app-quick-actions>
              </div>
            </div>

            <!-- Charts Section -->
            <div class="flex gap-4 mt-6">
              <!-- Cases Progress Overview Chart -->
              <div class="flex-1">
                <app-cases-progress-chart></app-cases-progress-chart>
              </div>
              
              <!-- Cases by Channels Chart -->
              <div class="w-auto">
                <app-cases-by-channels-chart></app-cases-by-channels-chart>
              </div>
            </div>

            <!-- Loading Overlay -->
            <div 
              *ngIf="isLoading()" 
              class="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50"
            >
              <mat-card class="p-6 flex flex-col items-center">
                <mat-icon class="animate-spin text-blue-600 text-4xl mb-2">refresh</mat-icon>
                <p class="text-gray-600">Loading dashboard data...</p>
              </mat-card>
            </div>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .mat-mdc-form-field {
      height: 40px;
    }
    
    .mat-mdc-form-field .mat-mdc-text-field-wrapper {
      height: 40px;
    }

    @media (max-width: 768px) {
      .flex {
        flex-direction: column;
      }
      
      .sidebar-width {
        width: 100%;
        height: auto;
      }
      
      .gap-4 {
        flex-wrap: wrap;
      }
      
      .content-width {
        width: 100%;
        min-width: 200px;
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  // Filter form controls
  dateRangeForm = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });
  
  workspaceControl = new FormControl<string | null>(null);
  workstreamControl = new FormControl<string | null>(null);
  agentControl = new FormControl<string | null>(null);

  // Filter options
  workspaceOptions: FilterOption[] = [];
  workstreamOptions: FilterOption[] = [];
  agentOptions: FilterOption[] = [];

  // Loading state from service
  get isLoading() {
    return this.dashboardService.getIsLoading();
  }

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.initializeFilterOptions();
    this.loadDashboardData();
  }

  private initializeFilterOptions(): void {
    this.workspaceOptions = this.dashboardService.getWorkspaceOptions();
    this.workstreamOptions = this.dashboardService.getWorkstreamOptions();
    this.agentOptions = this.dashboardService.getAgentOptions();
  }

  private loadDashboardData(): void {
    // Load dashboard data - service handles loading state
    this.dashboardService.loadDashboardData();
  }

  applyFilters(): void {
    const filterState: FilterState = {
      dateRange: {
        from: this.dateRangeForm.value.start || undefined,
        to: this.dateRangeForm.value.end || undefined
      },
      workspace: this.workspaceControl.value || undefined,
      workstream: this.workstreamControl.value || undefined,
      agent: this.agentControl.value || undefined
    };

    this.dashboardService.updateFilters(filterState);
    this.dashboardService.applyFilters();
  }

  resetFilters(): void {
    // Reset form controls
    this.dateRangeForm.reset();
    this.workspaceControl.reset();
    this.workstreamControl.reset();
    this.agentControl.reset();

    // Reset service filters
    this.dashboardService.resetFilters();
    this.dashboardService.applyFilters();
  }
}