import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, forkJoin } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { 
  DashboardCard, 
  CaseData, 
  FilterState, 
  FilterOption, 
  QuickAction,
  NavigationItem,
  WorkspaceItem,
  METRIC_CARDS_DATA,
  RECENT_CASES_DATA,
  QUICK_ACTION_ITEMS,
  WORKSPACE_OPTIONS,
  WORKSTREAM_OPTIONS,
  AGENT_OPTIONS,
  NAVIGATION_ITEMS,
  WORKSPACE_ITEMS
} from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  // State management using signals (Angular 16+ approach)
  private filterState = signal<FilterState>({
    dateRange: undefined,
    workspace: undefined,
    workstream: undefined,
    agent: undefined
  });

  private isLoading = signal<boolean>(false);
  private error = signal<string | null>(null);

  constructor(private http: HttpClient) {}

  // Getters for reactive state
  getFilterState() {
    return this.filterState.asReadonly();
  }

  getIsLoading() {
    return this.isLoading.asReadonly();
  }

  getError() {
    return this.error.asReadonly();
  }

  // Filter management methods
  updateFilters(partialFilters: Partial<FilterState>): void {
    this.filterState.update(current => ({
      ...current,
      ...partialFilters
    }));
  }

  resetFilters(): void {
    this.filterState.set({
      dateRange: undefined,
      workspace: undefined,
      workstream: undefined,
      agent: undefined
    });
  }

  applyFilters(): void {
    // In a real app, this would trigger an API call with current filter state
    console.log('Applying filters:', this.filterState());
    this.loadDashboardData();
  }

  // Data retrieval methods (currently using static data, but can be easily switched to HTTP calls)
  getMetricCards(): Observable<DashboardCard[]> {
    // Use modern RxJS pattern with delay operator
    return of(METRIC_CARDS_DATA).pipe(
      delay(500)
    );
  }

  getRecentCases(): Observable<CaseData[]> {
    // Use modern RxJS pattern with proper filtering
    return of(RECENT_CASES_DATA).pipe(
      delay(300),
      map(cases => {
        const filters = this.filterState();
        let filteredCases = cases;
        
        // Apply filtering by agent with proper string replacement
        if (filters.agent) {
          filteredCases = filteredCases.filter(caseItem => 
            caseItem.assignee.toLowerCase().replaceAll(' ', '-') === filters.agent
          );
        }
        
        return filteredCases;
      })
    );
  }

  getQuickActions(): Observable<QuickAction[]> {
    return of(QUICK_ACTION_ITEMS);
  }

  // Static data getters (for dropdowns and UI components)
  getWorkspaceOptions(): FilterOption[] {
    return WORKSPACE_OPTIONS;
  }

  getWorkstreamOptions(): FilterOption[] {
    return WORKSTREAM_OPTIONS;
  }

  getAgentOptions(): FilterOption[] {
    return AGENT_OPTIONS;
  }

  getNavigationItems(): NavigationItem[] {
    return NAVIGATION_ITEMS;
  }

  getWorkspaceItems(): WorkspaceItem[] {
    return WORKSPACE_ITEMS;
  }

  // Utility method to refresh all dashboard data
  loadDashboardData(): void {
    this.isLoading.set(true);
    this.error.set(null);

    // Use modern RxJS forkJoin for parallel data loading
    const dataStreams = {
      metricCards: this.getMetricCards(),
      recentCases: this.getRecentCases(),
      quickActions: this.getQuickActions()
    };

    forkJoin(dataStreams).subscribe({
      next: (data) => {
        // Data loaded successfully
        this.isLoading.set(false);
      },
      error: (error) => {
        this.error.set('Failed to load dashboard data');
        this.isLoading.set(false);
        console.error('Dashboard data loading error:', error);
      }
    });
  }

  // Method for future API integration
  private makeHttpRequest<T>(endpoint: string, filters?: FilterState): Observable<T> {
    const params: any = {};
    
    if (filters) {
      if (filters.workspace) params.workspace = filters.workspace;
      if (filters.workstream) params.workstream = filters.workstream;
      if (filters.agent) params.agent = filters.agent;
      if (filters.dateRange) {
        if (filters.dateRange.from) params.dateFrom = filters.dateRange.from.toISOString();
        if (filters.dateRange.to) params.dateTo = filters.dateRange.to.toISOString();
      }
    }

    return this.http.get<T>(`/api/dashboard/${endpoint}`, { params });
  }

  // Future methods for when backend is available:
  /*
  getMetricCardsFromAPI(): Observable<DashboardCard[]> {
    return this.makeHttpRequest<DashboardCard[]>('metrics', this.filterState());
  }

  getRecentCasesFromAPI(): Observable<CaseData[]> {
    return this.makeHttpRequest<CaseData[]>('recent-cases', this.filterState());
  }
  */
}