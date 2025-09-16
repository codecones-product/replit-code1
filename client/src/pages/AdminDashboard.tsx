import {
  CalendarIcon,
  EyeIcon,
  RotateCcwIcon,
} from "lucide-react";
import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { DateRange } from "react-day-picker";
import { AssignedCasesSection } from "./sections/AssignedCasesSection";
import { CasesByChannelsSection } from "./sections/CasesByChannelsSection";
import { CasesProgressOverviewSection } from "./sections/CasesProgressOverviewSection";
import { DashboardTopNavigationSection } from "./sections/DashboardTopNavigationSection";
import { InProgressCasesSection } from "./sections/InProgressCasesSection";
import { QuickActionsSection } from "./sections/QuickActionsSection";
import { RecentCasesSection } from "./sections/RecentCasesSection";
import { ResolvedCasesSection } from "./sections/ResolvedCasesSection";
import { WorkspacesSidebarSection } from "./sections/WorkspacesSidebarSection";

const metricCards = [
  {
    title: "Assigned Cases",
    value: "132",
    change: "+80 from the last month",
    changeColor: "text-theme-colorssuccess",
    borderColor: "border-[#0079dd]",
    icon: "/figmaAssets/project-icon-3-2.svg",
  },
  {
    title: "In Progress Cases",
    value: "132",
    change: "+10 from the last month",
    changeColor: "text-red-600",
    borderColor: "border-[#e4b600]",
    icon: "/figmaAssets/project-icon-3-2.svg",
  },
  {
    title: "Resolved Cases",
    value: "132",
    change: "+110 from the last month",
    changeColor: "text-theme-colorssuccess",
    borderColor: "border-[#029343]",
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
    borderColor: "border-[#5e04ad]",
    icon: "/figmaAssets/project-icon-3-1.svg",
  },
];

// Filter options data
const workspaceOptions = [
  { value: "customer-support", label: "Customer Support" },
  { value: "technical-support", label: "Technical Support" },
  { value: "sales", label: "Sales" },
];

const workstreamOptions = [
  { value: "billing-issues", label: "Billing Issues" },
  { value: "technical-problems", label: "Technical Problems" },
  { value: "general-inquiry", label: "General Inquiry" },
];

const agentOptions = [
  { value: "john-smith", label: "John Smith" },
  { value: "sarah-johnson", label: "Sarah Johnson" },
  { value: "mike-wilson", label: "Mike Wilson" },
  { value: "emily-davis", label: "Emily Davis" },
  { value: "tom-brown", label: "Tom Brown" },
];

// Filter types
type FilterState = {
  dateRange: DateRange | undefined;
  workspace: string | undefined;
  workstream: string | undefined;
  agent: string | undefined;
};

const recentCasesData = [
  {
    id: "CASE-001",
    title: "Login Issue - Unable to access dashboard",
    assignee: "John Smith",
    priority: "High",
    date: "2024-01-15",
    status: "To Do",
    statusColor: "bg-[#ffdfca]",
    statusTextColor: "text-orange-500",
    statusDotColor: "bg-orange-500",
  },
  {
    id: "CASE-002", 
    title: "Payment gateway integration bug",
    assignee: "Sarah Johnson",
    priority: "Urgent",
    date: "2024-01-14",
    status: "In Progress",
    statusColor: "bg-[#dfeeff]",
    statusTextColor: "text-[#007bff]",
    statusDotColor: "bg-[#007bff]",
  },
  {
    id: "CASE-003",
    title: "Mobile app crash on startup",
    assignee: "Mike Wilson",
    priority: "High",
    date: "2024-01-13",
    status: "Active",
    statusColor: "bg-[#bfffd6]",
    statusTextColor: "text-emerald-800",
    statusDotColor: "bg-emerald-400",
  },
  {
    id: "CASE-004",
    title: "Email notification not working",
    assignee: "Emily Davis",
    priority: "Medium",
    date: "2024-01-12",
    status: "To Do",
    statusColor: "bg-[#ffdfca]",
    statusTextColor: "text-orange-500",
    statusDotColor: "bg-orange-500",
  },
  {
    id: "CASE-005",
    title: "Database performance optimization",
    assignee: "Tom Brown",
    priority: "Low",
    date: "2024-01-11",
    status: "In Progress",
    statusColor: "bg-[#dfeeff]",
    statusTextColor: "text-[#007bff]",
    statusDotColor: "bg-[#007bff]",
  },
];

const visibilityIcons = [
  "/figmaAssets/visibility.png",
  "/figmaAssets/visibility-1.png",
  "/figmaAssets/visibility-2.png",
  "/figmaAssets/visibility-3.png",
  "/figmaAssets/visibility-4.png",
];

export const AdminDashboard = (): JSX.Element => {
  // Filter state management
  const [filters, setFilters] = useState<FilterState>({
    dateRange: undefined,
    workspace: undefined,
    workstream: undefined,
    agent: undefined,
  });

  // Handle filter changes
  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Handle apply filters
  const handleApplyFilters = () => {
    console.log('Applying filters:', filters);
    // Here you would typically filter the data or make API calls
  };

  // Handle reset filters
  const handleResetFilters = () => {
    setFilters({
      dateRange: undefined,
      workspace: undefined,
      workstream: undefined,
      agent: undefined,
    });
  };

  return (
    <div className="bg-[#edf3fb] min-h-screen w-full">
      <div className="flex">
        <WorkspacesSidebarSection />

        <main className="flex-1 flex flex-col">
          <DashboardTopNavigationSection />

          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <h2 className="[font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-base tracking-[0] leading-[normal]">
                Here's what's happening with the cases today
              </h2>

              <div className="flex gap-4 items-center">
                {/* Date Range Filter */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-[212px] h-[34px] bg-white rounded-md border border-solid border-[#f0f2f4] justify-start text-left font-normal"
                      data-testid="filter-date-range"
                    >
                      <CalendarIcon className="mr-2 h-5 w-5" />
                      <span className="[font-family:'Poppins',Helvetica] font-normal text-[#969ba0] text-xs tracking-[0] leading-[normal]">
                        {filters.dateRange ? (
                          filters.dateRange.from ? (
                            filters.dateRange.to ? (
                              `${format(filters.dateRange.from, "MM/dd/yyyy")} - ${format(filters.dateRange.to, "MM/dd/yyyy")}`
                            ) : (
                              format(filters.dateRange.from, "MM/dd/yyyy")
                            )
                          ) : (
                            "Select Date Range"
                          )
                        ) : (
                          "Select Date Range"
                        )}
                      </span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={filters.dateRange?.from}
                      selected={filters.dateRange}
                      onSelect={(dateRange) => handleFilterChange('dateRange', dateRange)}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>

                {/* Workspace Filter */}
                <Select
                  value={filters.workspace || undefined}
                  onValueChange={(value) => handleFilterChange('workspace', value)}
                >
                  <SelectTrigger
                    className="w-[212px] h-[34px] bg-white rounded-md border border-solid border-[#f0f2f4]"
                    data-testid="filter-workspace"
                  >
                    <SelectValue placeholder="Select Workspace" />
                  </SelectTrigger>
                  <SelectContent>
                    {workspaceOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Workstream Filter */}
                <Select
                  value={filters.workstream || undefined}
                  onValueChange={(value) => handleFilterChange('workstream', value)}
                >
                  <SelectTrigger
                    className="w-[212px] h-[34px] bg-white rounded-md border border-solid border-[#f0f2f4]"
                    data-testid="filter-workstream"
                  >
                    <SelectValue placeholder="Select Workstream" />
                  </SelectTrigger>
                  <SelectContent>
                    {workstreamOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Agent Filter */}
                <Select
                  value={filters.agent || undefined}
                  onValueChange={(value) => handleFilterChange('agent', value)}
                >
                  <SelectTrigger
                    className="w-[212px] h-[34px] bg-white rounded-md border border-solid border-[#f0f2f4]"
                    data-testid="filter-agent"
                  >
                    <SelectValue placeholder="Select Agent" />
                  </SelectTrigger>
                  <SelectContent>
                    {agentOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button 
                  className="bg-[#0079dd] h-[34px] px-3 [font-family:'Poppins',Helvetica] font-medium text-white text-xs"
                  onClick={handleApplyFilters}
                  data-testid="button-apply-filters"
                >
                  Apply
                </Button>

                <button
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={handleResetFilters}
                  data-testid="button-reset-filters"
                >
                  <RotateCcwIcon className="w-6 h-6" />
                  <span className="[font-family:'Poppins',Helvetica] font-medium text-[#0079dd] text-xs underline">
                    Reset
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-4">
              {metricCards.map((card, index) => (
                <Card
                  key={index}
                  className={`bg-theme-colorswhite rounded-lg border-l-[3px] [border-left-style:solid] ${card.borderColor} shadow-smooth-shadow-level-2 h-[133px]`}
                >
                  <CardContent className="p-3 h-full flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <h3 className="[font-family:'Poppins',Helvetica] font-medium text-gray-800 text-sm tracking-[0] leading-[normal]">
                        {card.title}
                      </h3>
                      <img
                        className="w-8 h-8"
                        alt="Project icon"
                        src={card.icon}
                      />
                    </div>

                    <div className="flex flex-col items-start gap-2.5">
                      <div className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-3xl tracking-[-0.60px] leading-[42px]">
                        {card.value}
                        {card.unit && (
                          <span className="font-medium text-sm tracking-[-0.04px] ml-1">
                            {card.unit}
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className={`[font-family:'Poppins',Helvetica] font-medium text-[13px] tracking-[0] leading-[normal] ${card.changeColor}`}
                    >
                      {card.change}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Bar Chart, Donut Chart and Quick Actions Section */}
            <div className="flex gap-6">
              <div className="flex-1">
                <RecentCasesSection />
              </div>
              <div className="w-[300px]">
                <QuickActionsSection />
              </div>
            </div>

            <div className="flex gap-6 mt-6">
              <div className="flex-1">
                <Card className="bg-white rounded-[12px_12px_0px_0px] h-[349px]">
                  <CardContent className="p-0 h-full">
                    <div className="p-4 border-b">
                      <div className="flex justify-between items-center">
                        <h3 className="[font-family:'Poppins',Helvetica] font-medium text-black-60 text-sm tracking-[0] leading-[normal]">
                          Recent Cases
                        </h3>
                        <Button
                          variant="outline"
                          className="h-[29px] px-3 border-[#2196f3] text-[#2196f3] [font-family:'Poppins',Helvetica] font-medium text-xs"
                        >
                          View All
                        </Button>
                      </div>
                    </div>

                    <div className="bg-[#e6edf754] h-[52px] flex items-center px-4">
                      <div className="w-20 [font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
                        Case ID
                      </div>
                      <div className="flex-1 [font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
                        Title
                      </div>
                      <div className="w-24 [font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
                        Assignee
                      </div>
                      <div className="w-20 [font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
                        Priority
                      </div>
                      <div className="w-24 [font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
                        Date
                      </div>
                      <div className="w-24 [font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
                        Status
                      </div>
                      <div className="w-12"></div>
                    </div>

                    <div className="space-y-0">
                      {recentCasesData.map((item, index) => (
                        <div
                          key={index}
                          className="h-[50px] bg-white border border-solid border-[#f4f6f8] flex items-center px-4"
                        >
                          <div className="w-20 [font-family:'Poppins',Helvetica] font-normal text-[#080f20] text-xs tracking-[0] leading-[normal]">
                            {item.id}
                          </div>
                          <div className="flex-1 [font-family:'Poppins',Helvetica] font-normal text-[#080f20] text-xs tracking-[0] leading-[normal] truncate pr-2">
                            {item.title}
                          </div>
                          <div className="w-24 [font-family:'Poppins',Helvetica] font-normal text-[#080f20] text-xs tracking-[0] leading-[normal] truncate">
                            {item.assignee}
                          </div>
                          <div className="w-20 [font-family:'Poppins',Helvetica] font-normal text-[#080f20] text-xs tracking-[0] leading-[normal]">
                            {item.priority}
                          </div>
                          <div className="w-24 [font-family:'Poppins',Helvetica] font-normal text-[#969ba0] text-xs tracking-[0] leading-[normal]">
                            {item.date}
                          </div>
                          <div className="w-24 flex items-center">
                            <Badge
                              className={`${item.statusColor} ${item.statusTextColor} gap-1.5 px-2 py-0.5 rounded-xl border-0`}
                            >
                              <div
                                className={`w-1.5 h-1.5 ${item.statusDotColor} rounded-[3px]`}
                              />
                              <span className="[font-family:'Inter',Helvetica] font-medium text-[11px] text-center tracking-[0] leading-5">
                                {item.status}
                              </span>
                            </Badge>
                          </div>
                          <div className="w-12 flex justify-end">
                            <EyeIcon className="w-5 h-5 text-[#969ba0] cursor-pointer hover:text-[#080f20]" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>

      <div className="hidden">
        <AssignedCasesSection />
        <InProgressCasesSection />
        <CasesProgressOverviewSection />
        <ResolvedCasesSection />
      </div>
    </div>
  );
};
