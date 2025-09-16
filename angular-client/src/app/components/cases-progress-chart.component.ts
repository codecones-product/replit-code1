import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartEvent, ChartType } from 'chart.js';

@Component({
  selector: 'app-cases-progress-chart',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, BaseChartDirective],
  template: `
    <mat-card class="bg-white rounded-xl">
      <mat-card-content class="p-5 h-[317px]">
        <div class="flex items-center gap-5 mb-8">
          <h3 class="font-medium text-gray-700 text-sm">
            Cases Progress Overview - Last 07 Days
          </h3>
        </div>

        <div class="h-64 w-full" style="position: relative;">
          <canvas 
            baseChart
            [data]="barChartData"
            [options]="barChartOptions"
            [type]="barChartType"
            data-testid="chart-cases-progress">
          </canvas>
        </div>

        <!-- Custom Legend -->
        <div class="flex justify-center gap-7 mt-4">
          <div *ngFor="let item of legendItems" class="flex items-center gap-2">
            <div class="w-3 h-3 rounded-sm" [style.background-color]="item.color"></div>
            <span class="font-normal text-gray-800 text-xs">{{ item.label }}</span>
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
      padding: 20px !important;
    }
  `]
})
export class CasesProgressChartComponent implements OnInit {
  
  public barChartType: ChartType = 'bar';
  
  // Chart data based on React implementation
  public barChartData: ChartData<'bar'> = {
    labels: ['Sept 10', 'Sept 11', 'Sept 12', 'Sept 13', 'Sept 14', 'Sept 15', 'Sept 16'],
    datasets: [
      {
        label: 'Active Cases',
        data: [65, 29, 90, 35, 85, 90, 55], // Converted from height values in React
        backgroundColor: '#0079dd',
        borderColor: '#0079dd',
        borderWidth: 0,
        borderRadius: 50,
        borderSkipped: false,
        barThickness: 10,
        maxBarThickness: 10,
      },
      {
        label: 'Resolved Cases',
        data: [85, 65, 15, 12, 75, 45, 78], // Converted from height values in React
        backgroundColor: '#21a15b',
        borderColor: '#21a15b',
        borderWidth: 0,
        borderRadius: 50,
        borderSkipped: false,
        barThickness: 10,
        maxBarThickness: 10,
      },
      {
        label: 'Overdue Cases',
        data: [60, 65, 15, 12, 75, 45, 78], // Converted from height values in React
        backgroundColor: '#c20808',
        borderColor: '#c20808',
        borderWidth: 0,
        borderRadius: 50,
        borderSkipped: false,
        barThickness: 10,
        maxBarThickness: 10,
      }
    ]
  };

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#969ba0',
          font: {
            family: 'Poppins',
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: '#f0f2f4',
          lineWidth: 1,
        },
        ticks: {
          stepSize: 20,
          color: '#969ba0',
          font: {
            family: 'Poppins',
            size: 11,
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false, // We'll use custom legend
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
            return `${context[0].label}`;
          },
          label: (context: any) => {
            return `${context.dataset.label}: ${context.parsed.y} cases`;
          }
        }
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  public legendItems = [
    { label: 'Active Cases', color: '#0079dd' },
    { label: 'Resolved Cases', color: '#21a15b' },
    { label: 'Overdue Cases', color: '#c20808' },
  ];

  ngOnInit(): void {
    // Component initialization
  }

  // Chart events
  public chartClicked({ event, active }: { event?: ChartEvent; active?: {}[] }): void {
    // Handle chart click events if needed
  }

  public chartHovered({ event, active }: { event?: ChartEvent; active?: {}[] }): void {
    // Handle chart hover events if needed
  }
}