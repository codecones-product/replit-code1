import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { DashboardService } from '../services/dashboard.service';
import { NavigationItem, WorkspaceItem } from '../models/dashboard.model';

@Component({
  selector: 'app-workspaces-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatDividerModule
  ],
  template: `
    <aside class="w-[267px] h-[1038px] bg-white rounded-[0px_4px_4px_0px] shadow-lg relative">
      <!-- Header -->
      <header class="w-full h-[70px] bg-gray-100 flex items-center justify-center">
        <img
          class="w-full h-full object-cover"
          alt="Top"
          src="/figmaAssets/top.svg"
          onerror="this.style.display='none'"
        />
      </header>

      <!-- Collapse button -->
      <button 
        mat-icon-button 
        class="absolute top-[81px] left-[248px] w-6 h-6 bg-white rounded-full border border-gray-200 shadow-sm"
        data-testid="button-collapse-sidebar"
      >
        <mat-icon class="w-4 h-4">chevron_left</mat-icon>
      </button>

      <!-- Navigation content -->
      <nav class="px-[18px] mt-[44px]">
        <!-- Dashboard active item -->
        <div class="w-[230px] h-11 bg-blue-50 rounded-md overflow-hidden mb-[30px]">
          <div class="flex items-center gap-3 px-3.5 py-[11px]">
            <mat-icon class="w-5 h-5 text-blue-600">home</mat-icon>
            <span class="text-blue-600 font-medium text-sm">
              Dashboard
            </span>
          </div>
        </div>

        <!-- Navigation items -->
        <div class="space-y-[35px] mb-[45px]">
          <div 
            *ngFor="let item of navigationItems" 
            class="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded-md"
            [attr.data-testid]="'nav-item-' + item.label.toLowerCase().replace(' ', '-')"
          >
            <div class="flex items-center gap-3">
              <mat-icon class="w-[22px] h-[22px] text-gray-500">{{ item.icon }}</mat-icon>
              <span class="text-gray-500 font-medium text-sm">
                {{ item.label }}
              </span>
            </div>
            <mat-icon *ngIf="item.hasChevron" class="w-6 h-6 text-gray-500">chevron_left</mat-icon>
          </div>
        </div>

        <mat-divider class="mb-[39px]"></mat-divider>

        <!-- Workspaces section -->
        <section class="w-[223px]">
          <div class="flex items-center justify-between mb-[18px]">
            <div class="flex items-center gap-[17px]">
              <img
                class="w-6 h-6"
                alt="Workspaces"
                src="/figmaAssets/workspaces.png"
                onerror="this.style.display='none'"
              />
              <span class="font-medium text-gray-500 text-sm">
                Workspaces
              </span>
            </div>
            <img
              class="w-[35px] h-8"
              alt="Group"
              src="/figmaAssets/group-1171277783.png"
              onerror="this.style.display='none'"
            />
          </div>

          <!-- My Workspace -->
          <div class="mb-6">
            <div class="relative w-[173px] h-8 rounded-md border border-gray-200">
              <div class="absolute w-5 h-5 top-[5px] left-[5px] bg-orange-500 rounded-sm flex items-center justify-center">
                <span class="font-bold text-white text-xs">w</span>
              </div>
              <span class="absolute top-1.5 left-[30px] font-normal text-gray-400 text-xs">
                My Workspace
              </span>
              <mat-icon class="absolute top-[3px] left-[143px] w-6 h-6 text-gray-500">chevron_left</mat-icon>
            </div>
          </div>

          <!-- Workspace items -->
          <div class="space-y-9 mb-12">
            <div 
              *ngFor="let workspace of workspaceItems" 
              class="flex items-center gap-[26px] ml-[26px] cursor-pointer hover:bg-gray-50 p-1 rounded-md"
              [attr.data-testid]="'workspace-' + workspace.name.toLowerCase().replace(' ', '-')"
            >
              <img 
                class="w-5 h-5" 
                alt="Group" 
                [src]="workspace.avatar"
                onerror="this.style.display='none'"
              />
              <span class="font-normal text-gray-400 text-xs">
                {{ workspace.name }}
              </span>
            </div>
          </div>

          <button 
            class="ml-3.5 font-medium text-gray-500 text-xs hover:text-blue-600 transition-colors"
            data-testid="button-view-all-workspaces"
          >
            View All Workspaces
          </button>
        </section>
      </nav>
    </aside>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class WorkspacesSidebarComponent implements OnInit {
  navigationItems: NavigationItem[] = [];
  workspaceItems: WorkspaceItem[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.navigationItems = this.dashboardService.getNavigationItems();
    this.workspaceItems = this.dashboardService.getWorkspaceItems();
  }
}