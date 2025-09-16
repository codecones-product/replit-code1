import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div class="sm:mx-auto sm:w-full sm:max-w-md">
        <div class="text-center">
          <mat-icon class="mx-auto h-24 w-24 text-gray-400 dark:text-gray-600" style="font-size: 96px; height: 96px; width: 96px;">
            error_outline
          </mat-icon>
          <h2 class="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
            Page not found
          </h2>
          <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Sorry, we couldn't find the page you're looking for.
          </p>
        </div>

        <div class="mt-8 text-center">
          <button 
            mat-raised-button 
            color="primary" 
            routerLink="/"
            data-testid="button-back-dashboard"
          >
            <mat-icon>home</mat-icon>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class NotFoundComponent {
}