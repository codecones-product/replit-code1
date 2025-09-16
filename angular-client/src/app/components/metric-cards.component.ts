import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { DashboardService } from '../services/dashboard.service';
import { DashboardCard } from '../models/dashboard.model';

@Component({
  selector: 'app-metric-cards',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule
  ],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <mat-card 
        *ngFor="let card of metricCards(); trackBy: trackByTitle" 
        class="bg-white rounded-lg border-l-[3px] shadow-md h-[133px] overflow-hidden"
        [ngClass]="getBorderClass(card.borderColor)"
        [attr.data-testid]="'metric-card-' + card.title.toLowerCase().replace(' ', '-')"
      >
        <mat-card-content class="p-3 h-full flex flex-col justify-between">
          <!-- Header with title and icon -->
          <div class="flex justify-between items-start">
            <h3 class="font-medium text-gray-800 text-sm">
              {{ card.title }}
            </h3>
            <img
              class="w-8 h-8"
              alt="Metric icon"
              [src]="card.icon"
              onerror="this.style.display='none'"
            />
          </div>

          <!-- Value section -->
          <div class="flex flex-col items-start gap-2.5">
            <div class="font-semibold text-gray-900 text-3xl leading-10">
              {{ card.value }}
              <span *ngIf="card.unit" class="font-medium text-sm ml-1">
                {{ card.unit }}
              </span>
            </div>
          </div>

          <!-- Change indicator -->
          <div class="font-medium text-sm" [ngClass]="card.changeColor">
            {{ card.change }}
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class MetricCardsComponent implements OnInit {
  metricCards = signal<DashboardCard[]>([]);
  isLoading = signal<boolean>(false);

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadMetricCards();
  }

  private loadMetricCards(): void {
    this.isLoading.set(true);
    this.dashboardService.getMetricCards().subscribe({
      next: (cards) => {
        this.metricCards.set(cards);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading metric cards:', error);
        this.isLoading.set(false);
      }
    });
  }

  getBorderClass(borderColor: string): string {
    // Convert Tailwind border color to CSS class
    const colorMap: { [key: string]: string } = {
      'border-blue-500': 'border-l-blue-500',
      'border-yellow-500': 'border-l-yellow-500',
      'border-green-500': 'border-l-green-500',
      'border-amber-800': 'border-l-amber-800',
      'border-purple-500': 'border-l-purple-500',
      'border-[#0079dd]': 'border-l-blue-600',
      'border-[#e4b600]': 'border-l-yellow-600',
      'border-[#029343]': 'border-l-green-600',
      'border-[#5e04ad]': 'border-l-purple-600'
    };
    return colorMap[borderColor] || 'border-l-gray-400';
  }

  trackByTitle(index: number, item: DashboardCard): string {
    return item.title;
  }
}