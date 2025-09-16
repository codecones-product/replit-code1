import React from "react";
import { ChevronRightIcon, MessageSquareIcon, UserPlusIcon, TicketIcon, BarChart3Icon } from "lucide-react";

const quickActionItems = [
  {
    title: "Integrate Channel",
    description: "Add communication channels",
    icon: MessageSquareIcon,
    iconBg: "bg-[#e3f2fd]",
    iconColor: "text-[#1976d2]",
  },
  {
    title: "Add New Customer", 
    description: "Create new profiles",
    icon: UserPlusIcon,
    iconBg: "bg-[#e8f5e8]",
    iconColor: "text-[#2e7d32]",
  },
  {
    title: "Create Ticket",
    description: "Help client with an issue", 
    icon: TicketIcon,
    iconBg: "bg-[#fff3e0]",
    iconColor: "text-[#f57c00]",
  },
  {
    title: "View Analytics",
    description: "Performance data",
    icon: BarChart3Icon,
    iconBg: "bg-[#f3e5f5]",
    iconColor: "text-[#7b1fa2]",
  },
];

export const QuickActionsSection = (): JSX.Element => {
  return (
    <div className="w-full bg-white rounded-xl p-5 h-[317px]">
      <h2 className="[font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-lg tracking-[0] leading-[normal] mb-6">
        Quick Actions
      </h2>

      <div className="space-y-4">
        {quickActionItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 hover:bg-[#f8f9fa] rounded-lg transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 ${item.iconBg} rounded-lg flex items-center justify-center`}>
                <item.icon className={`w-5 h-5 ${item.iconColor}`} />
              </div>
              <div>
                <h3 className="[font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
                  {item.title}
                </h3>
                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#969ba0] text-xs tracking-[0] leading-[normal] mt-1">
                  {item.description}
                </p>
              </div>
            </div>
            <ChevronRightIcon className="w-4 h-4 text-[#969ba0] group-hover:text-[#080f20] transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
};
