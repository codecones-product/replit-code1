import React from "react";

export const CasesProgressOverviewSection = (): JSX.Element => {
  const priorityItems = [
    {
      label: "High",
      color: "bg-red-600",
      textColor: "text-red-600",
      position: "top-[51px] left-2",
    },
    {
      label: "Urgent",
      color: "bg-[#174acc]",
      textColor: "text-[#174acc]",
      position: "top-[99px] left-0",
    },
    {
      label: "Low",
      color: "bg-orange-500",
      textColor: "text-orange-500",
      position: "top-[147px] left-[9px]",
    },
    {
      label: "Urgent",
      color: "bg-[#174acc]",
      textColor: "text-[#174acc]",
      position: "top-[195px] left-0",
    },
    {
      label: "High",
      color: "bg-red-600",
      textColor: "text-red-600",
      position: "top-[243px] left-2",
    },
  ];

  return (
    <div className="w-16 h-[259px] relative">
      <div className="absolute top-0 left-1.5 [font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
        Priority
      </div>

      {priorityItems.map((item, index) => (
        <div key={index} className={`absolute w-16 h-4 ${item.position}`}>
          <div
            className={`absolute w-2 h-2 top-1 left-0 ${item.color} rounded`}
          />
          <div
            className={`absolute top-0 left-4 ${item.textColor} leading-4 [font-family:'Inter',Helvetica] font-medium text-sm tracking-[0] whitespace-nowrap`}
          >
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
};
