import {
  ChevronLeftIcon,
  FileTextIcon,
  HomeIcon,
  UserCheckIcon,
  UsersIcon,
} from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navigationItems = [
  {
    icon: UserCheckIcon,
    label: "User Management",
    hasChevron: true,
    active: false,
  },
  {
    icon: UsersIcon,
    label: "Customers",
    hasChevron: false,
    active: false,
  },
  {
    icon: FileTextIcon,
    label: "Audit Logs",
    hasChevron: false,
    active: false,
  },
];

const workspaceItems = [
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

export const WorkspacesSidebarSection = (): JSX.Element => {
  return (
    <aside className="w-[267px] h-[1038px] bg-white rounded-[0px_4px_4px_0px] shadow-[0px_5px_44px_#00000012] relative">
      <header className="w-[267px] h-[70px]">
        <img
          className="w-full h-full object-cover"
          alt="Top"
          src="/figmaAssets/top.svg"
        />
      </header>

      <Button
        variant="outline"
        size="sm"
        className="absolute top-[81px] left-[248px] w-6 h-6 p-1 bg-white rounded-[99px] border border-solid border-slate-200"
      >
        <ChevronLeftIcon className="w-4 h-4" />
      </Button>

      <nav className="px-[18px] mt-[44px]">
        <div className="w-[230px] h-11 bg-[#e2f1ff] rounded-[5px] overflow-hidden mb-[30px]">
          <div className="flex items-center gap-3 px-3.5 py-[11px]">
            <HomeIcon className="w-5 h-5 text-[#0079dd]" />
            <span className="text-[#0079dd] font-base-medium font-[number:var(--base-medium-font-weight)] text-[length:var(--base-medium-font-size)] tracking-[var(--base-medium-letter-spacing)] leading-[var(--base-medium-line-height)] [font-style:var(--base-medium-font-style)]">
              Dashboard
            </span>
          </div>
        </div>

        <div className="space-y-[35px] mb-[45px]">
          {navigationItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <item.icon className="w-[22px] h-[22px] text-slate-500" />
                <span className="text-slate-500 font-base-medium font-[number:var(--base-medium-font-weight)] text-[length:var(--base-medium-font-size)] tracking-[var(--base-medium-letter-spacing)] leading-[var(--base-medium-line-height)] [font-style:var(--base-medium-font-style)]">
                  {item.label}
                </span>
              </div>
              {item.hasChevron && (
                <ChevronLeftIcon className="w-6 h-6 text-slate-500" />
              )}
            </div>
          ))}
        </div>

        <Separator className="w-[267px] h-px -mx-[18px] mb-[39px]" />

        <section className="w-[223px]">
          <div className="flex items-center justify-between mb-[18px]">
            <div className="flex items-center gap-[17px]">
              <img
                className="w-6 h-6"
                alt="Workspaces"
                src="/figmaAssets/workspaces.png"
              />
              <span className="[font-family:'Poppins',Helvetica] font-medium text-slate-500 text-sm">
                Workspaces
              </span>
            </div>
            <img
              className="w-[35px] h-8"
              alt="Group"
              src="/figmaAssets/group-1171277783.png"
            />
          </div>

          <div className="mb-6">
            <div className="relative w-[173px] h-8 rounded-[5px] border border-solid border-[#f0f2f4]">
              <div className="absolute w-5 h-5 top-[5px] left-[5px] bg-orange-500 rounded-sm flex items-center justify-center">
                <span className="[font-family:'Poppins',Helvetica] font-bold text-white text-xs">
                  w
                </span>
              </div>
              <span className="absolute top-1.5 left-[30px] [font-family:'Poppins',Helvetica] font-normal text-[#969ba0] text-xs">
                My Workspace
              </span>
              <ChevronLeftIcon className="absolute top-[3px] left-[143px] w-6 h-6 text-slate-500" />
            </div>
            <img
              className="absolute w-[35px] h-8 top-[479px] left-[209px]"
              alt="Nav item"
              src="/figmaAssets/nav-item-5.svg"
            />
          </div>

          <div className="space-y-9 mb-12">
            {workspaceItems.map((workspace, index) => (
              <div
                key={index}
                className="flex items-center gap-[26px] ml-[26px]"
              >
                <img className="w-5 h-5" alt="Group" src={workspace.avatar} />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#969ba0] text-xs">
                  {workspace.name}
                </span>
              </div>
            ))}
          </div>

          <button className="ml-3.5 [font-family:'Poppins',Helvetica] font-medium text-slate-500 text-xs">
            View All Workspaces
          </button>
        </section>
      </nav>
    </aside>
  );
};
