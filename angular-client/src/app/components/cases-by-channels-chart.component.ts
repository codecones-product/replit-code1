import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartEvent, ChartType } from 'chart.js';

@Component({
  selector: 'app-cases-by-channels-chart',
  standalone: true,
  imports: [CommonModule, MatCardModule, BaseChartDirective],
  template: `
    <mat-card class="w-[254px] bg-gray-50 rounded-xl overflow-hidden">
      <mat-card-content class="p-0 h-[317px] relative">
        <!-- Chart Header -->
        <div class="p-5 pb-0">
          <h3 class="font-medium text-gray-800 text-sm">
            Cases By Channels
          </h3>
        </div>

        <!-- Donut Chart Container -->
        <div class="h-48 w-full flex items-center justify-center" style="position: relative;">
          <canvas 
            baseChart
            [data]="doughnutChartData"
            [options]="{...doughnutChartOptions, ...doughnutOptions}"
            [type]="doughnutChartType"
            data-testid="chart-cases-by-channels">
          </canvas>
          
          <!-- Center Total -->
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div class="text-center">
              <div class="text-2xl font-normal text-gray-800">{{ getTotalCases() }}</div>
            </div>
          </div>
        </div>

        <!-- Channel Details -->
        <div class="px-6 pb-4 space-y-4">
          <div *ngFor="let channel of channelData" class="space-y-2">
            <!-- Channel Info Row -->
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-600">{{ channel.label }}</span>
              <span class="text-sm text-gray-600">{{ channel.value }}</span>
            </div>
            
            <!-- Progress Bar -->
            <div class="w-full h-1 bg-gray-200 rounded-full">
              <div 
                class="h-1 rounded-full transition-all duration-300"
                [style.width.%]="getPercentage(channel.value)"
                [style.background-color]="channel.color">
              </div>
            </div>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .mat-mdc-card-content {
      padding: 0 !important;
    }
    
    canvas {
      max-height: 160px !important;
    }
  `]
})
export class CasesByChannelsChartComponent implements OnInit {
  
  public doughnutChartType: ChartType = 'doughnut';
  
  // Channel data based on React implementation
  public channelData = [
    {
      label: 'Email',
      value: 12,
      color: '#ff6b9d', // lightchartrose equivalent
    },
    {
      label: 'Web Forms',
      value: 50,
      color: '#ff9800',
    }
  ];

  public doughnutChartData: ChartData<'doughnut'> = {
    labels: this.channelData.map(channel => channel.label),
    datasets: [
      {
        data: this.channelData.map(channel => channel.value),
        backgroundColor: this.channelData.map(channel => channel.color),
        borderColor: this.channelData.map(channel => channel.color),
        borderWidth: 0,
      }
    ]
  };

  public doughnutOptions = {
    cutout: '65%',
    radius: '90%'
  };

  public doughnutChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // We'll use custom legend below the chart
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#ddd',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          title: (context: any[]) => {
            return '';
          },
          label: (context: any) => {
            const label = context.label || '';
            const value = context.parsed;
            const total = this.getTotalCases();
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value} cases (${percentage}%)`;
          }
        }
      },
    },
    elements: {
      arc: {
        borderWidth: 0,
      },
    },
    interaction: {
      intersect: false,
    },
  };

  ngOnInit(): void {
    // Component initialization
  }

  public getTotalCases(): number {
    return this.channelData.reduce((total, channel) => total + channel.value, 0);
  }

  public getPercentage(value: number): number {
    const total = this.getTotalCases();
    return (value / total) * 100;
  }

  // Chart events
  public chartClicked({ event, active }: { event?: ChartEvent; active?: {}[] }): void {
    if (active && active.length > 0) {
      // Handle chart click events if needed
      console.log('Chart clicked:', active);
    }
  }

  public chartHovered({ event, active }: { event?: ChartEvent; active?: {}[] }): void {
    // Handle chart hover events if needed
  }
}