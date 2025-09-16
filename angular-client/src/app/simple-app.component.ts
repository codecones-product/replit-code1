import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-100 p-8">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">
          Admin Dashboard
        </h1>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-2">Total Cases</h3>
            <p class="text-3xl font-bold text-blue-600">1,234</p>
            <p class="text-sm text-green-600 mt-2">+12% from last month</p>
          </div>
          
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-2">Active Cases</h3>
            <p class="text-3xl font-bold text-orange-600">456</p>
            <p class="text-sm text-green-600 mt-2">+5% from last month</p>
          </div>
          
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-2">Resolved Cases</h3>
            <p class="text-3xl font-bold text-green-600">778</p>
            <p class="text-sm text-green-600 mt-2">+8% from last month</p>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Welcome to the Admin Dashboard</h2>
          <p class="text-gray-600">
            This Angular application is successfully served by the Express backend. 
            API endpoints are available and the build configuration is working correctly.
          </p>
          
          <div class="mt-4">
            <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
              Test API Connection
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class AppComponent {
  title = 'Admin Dashboard - Angular + Express';
}