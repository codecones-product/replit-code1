// Dashboard metric card interface based on React app
export interface DashboardCard {
  title: string;
  value: string;
  unit?: string;
  change: string;
  changeColor: string;
  borderColor: string;
  icon: string;
}

// Navigation item interface for sidebar
export interface NavigationItem {
  icon: string;
  label: string;
  hasChevron: boolean;
  active: boolean;
  route?: string;
}

// Workspace item interface
export interface WorkspaceItem {
  name: string;
  avatar: string;
  color: string;
}

// Enhanced case status interface
export interface CaseStatusData {
  name: string;
  color: string;
  textColor: string;
  dotColor: string;
}

// Chart data interface for Chart.js integration
export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string[];
    borderColor?: string;
    borderWidth?: number;
  }[];
}

// Recent cases data interface matching React structure
export interface CaseData {
  id: string;
  title: string;
  assignee: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  date: string;
  status: CaseStatusData;
}

// Filter state interface for dashboard filters
export interface FilterState {
  dateRange?: DateRange;
  workspace?: string;
  workstream?: string;
  agent?: string;
}

// Date range interface for calendar filters
export interface DateRange {
  from?: Date;
  to?: Date;
}

// Filter option interfaces
export interface FilterOption {
  value: string;
  label: string;
}

// Dashboard statistics interface
export interface DashboardStats {
  totalCases: number;
  resolvedCases: number;
  inProgressCases: number;
  openCases: number;
  avgResponseTime: string;
  avgResolutionTime: string;
}

// Quick action interface for action buttons
export interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  action: () => void;
}

// Workspace data interface
export interface Workspace {
  id: string;
  name: string;
  icon: string;
  isActive: boolean;
}

// Chart types enum
export enum ChartType {
  BAR = 'bar',
  DOUGHNUT = 'doughnut',
  LINE = 'line',
  PIE = 'pie'
}

// Priority and status enums for type safety
export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  URGENT = 'Urgent'
}

export enum CaseStatus {
  TODO = 'To Do',
  IN_PROGRESS = 'In Progress',
  ACTIVE = 'Active',
  RESOLVED = 'Resolved'
}

// Static data exports matching React component data
export const METRIC_CARDS_DATA: DashboardCard[] = [
  {
    title: "Assigned Cases",
    value: "132",
    change: "+80 from the last month",
    changeColor: "text-green-600",
    borderColor: "border-blue-500",
    icon: "/figmaAssets/project-icon-3-2.svg",
  },
  {
    title: "In Progress Cases",
    value: "132",
    change: "+10 from the last month",
    changeColor: "text-red-600",
    borderColor: "border-yellow-500",
    icon: "/figmaAssets/project-icon-3-2.svg",
  },
  {
    title: "Resolved Cases",
    value: "132",
    change: "+110 from the last month",
    changeColor: "text-green-600",
    borderColor: "border-green-500",
    icon: "/figmaAssets/project-icon-3-2.svg",
  },
  {
    title: "Avg. Response Time",
    value: "00:15",
    unit: "min",
    change: "+02 min from the last month",
    changeColor: "text-red-600",
    borderColor: "border-amber-800",
    icon: "/figmaAssets/project-icon-3.svg",
  },
  {
    title: "Avg. Resolution Time",
    value: "03:00",
    unit: "Hrs",
    change: "+30 min from the last month",
    changeColor: "text-red-600",
    borderColor: "border-purple-500",
    icon: "/figmaAssets/project-icon-3-1.svg",
  },
];

export const WORKSPACE_OPTIONS: FilterOption[] = [
  { value: "customer-support", label: "Customer Support" },
  { value: "technical-support", label: "Technical Support" },
  { value: "sales", label: "Sales" },
];

export const WORKSTREAM_OPTIONS: FilterOption[] = [
  { value: "billing-issues", label: "Billing Issues" },
  { value: "technical-problems", label: "Technical Problems" },
  { value: "general-inquiry", label: "General Inquiry" },
];

export const AGENT_OPTIONS: FilterOption[] = [
  { value: "john-smith", label: "John Smith" },
  { value: "sarah-johnson", label: "Sarah Johnson" },
  { value: "mike-wilson", label: "Mike Wilson" },
  { value: "emily-davis", label: "Emily Davis" },
  { value: "tom-brown", label: "Tom Brown" },
];

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    icon: "person_add",
    label: "User Management",
    hasChevron: true,
    active: false,
  },
  {
    icon: "people",
    label: "Customers",
    hasChevron: false,
    active: false,
  },
  {
    icon: "description",
    label: "Audit Logs",
    hasChevron: false,
    active: false,
  },
];

export const WORKSPACE_ITEMS: WorkspaceItem[] = [
  {
    name: "Workstream A",
    avatar: "/figmaAssets/group-1171277784.png",
    color: "bg-blue-500",
  },
  {
    name: "Workstream B",
    avatar: "/figmaAssets/group-1171277785.png",
    color: "bg-green-500",
  },
  {
    name: "Workstream C",
    avatar: "/figmaAssets/group-1171277774.png",
    color: "bg-yellow-500",
  },
];

export const RECENT_CASES_DATA: CaseData[] = [
  {
    id: "CASE-001",
    title: "Login Issue - Unable to access dashboard",
    assignee: "John Smith",
    priority: "High",
    date: "2024-01-15",
    status: {
      name: "To Do",
      color: "bg-orange-50",
      textColor: "text-orange-500",
      dotColor: "bg-orange-500",
    },
  },
  {
    id: "CASE-002",
    title: "Payment gateway integration bug",
    assignee: "Sarah Johnson",
    priority: "Urgent",
    date: "2024-01-14",
    status: {
      name: "In Progress",
      color: "bg-blue-50",
      textColor: "text-blue-500",
      dotColor: "bg-blue-500",
    },
  },
  {
    id: "CASE-003",
    title: "Mobile app crash on startup",
    assignee: "Mike Wilson",
    priority: "High",
    date: "2024-01-13",
    status: {
      name: "Active",
      color: "bg-green-50",
      textColor: "text-green-700",
      dotColor: "bg-green-400",
    },
  },
  {
    id: "CASE-004",
    title: "Email notification not working",
    assignee: "Emily Davis",
    priority: "Medium",
    date: "2024-01-12",
    status: {
      name: "To Do",
      color: "bg-orange-50",
      textColor: "text-orange-500",
      dotColor: "bg-orange-500",
    },
  },
  {
    id: "CASE-005",
    title: "Database performance optimization",
    assignee: "Tom Brown",
    priority: "Low",
    date: "2024-01-11",
    status: {
      name: "In Progress",
      color: "bg-blue-50",
      textColor: "text-blue-500",
      dotColor: "bg-blue-500",
    },
  },
];

export const QUICK_ACTION_ITEMS: QuickAction[] = [
  {
    id: "integrate-channel",
    title: "Integrate Channel",
    description: "Add communication channels",
    icon: "chat_bubble_outline",
    color: "primary",
    action: () => console.log("Integrate Channel clicked")
  },
  {
    id: "add-customer",
    title: "Add New Customer",
    description: "Create new profiles",
    icon: "person_add",
    color: "accent",
    action: () => console.log("Add Customer clicked")
  },
  {
    id: "create-ticket",
    title: "Create Ticket",
    description: "Help client with an issue",
    icon: "confirmation_number",
    color: "warn",
    action: () => console.log("Create Ticket clicked")
  },
  {
    id: "view-analytics",
    title: "View Analytics",
    description: "Performance data",
    icon: "bar_chart",
    color: "primary",
    action: () => console.log("View Analytics clicked")
  },
];