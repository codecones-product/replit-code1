import { BellIcon, ChevronDownIcon, LogOutIcon } from "lucide-react";
import React from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const DashboardTopNavigationSection = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    setLocation("/login");
  };

  return (
    <header className="flex w-full h-[70px] items-center justify-between px-7 py-3.5 bg-white border-r border-b border-slate-200">
      <div className="flex items-center">
        <h1 className="[font-family:'Inter',Helvetica] font-semibold text-[#1e88e5] text-xl tracking-[0] leading-[normal]">
          Welcome
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
          <BellIcon className="h-5 w-5 text-gray-600" />
        </Button>

        <Avatar className="h-10 w-10">
          <AvatarImage
            src="/figmaAssets/photo-1568602471122-7832951cc4c5.png"
            alt="William Adam"
          />
          <AvatarFallback>WA</AvatarFallback>
        </Avatar>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-auto p-2.5 gap-2.5">
              <span className="[font-family:'Inter',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
                {user?.name || "William Adam"}
              </span>
              <ChevronDownIcon className="h-4 w-4 text-gray-600" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
              <LogOutIcon className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
