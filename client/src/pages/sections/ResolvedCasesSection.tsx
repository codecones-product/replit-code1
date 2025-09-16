import React from "react";

export const ResolvedCasesSection = (): JSX.Element => {
  const assignees = [
    "Brooklyn Simmons",
    "Kristin Watson",
    "Jenny Wilson",
    "Jane Cooper",
    "Marvin McKinney",
  ];

  return (
    <div className="w-full">
      <div className="[font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal] mb-3">
        Assignee
      </div>

      <div className="flex flex-col gap-3">
        {assignees.map((assignee, index) => (
          <div
            key={index}
            className="[font-family:'Poppins',Helvetica] font-normal text-[#080f20] text-sm tracking-[0] leading-[normal]"
          >
            {assignee}
          </div>
        ))}
      </div>
    </div>
  );
};
