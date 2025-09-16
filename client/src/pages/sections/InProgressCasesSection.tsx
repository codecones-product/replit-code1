import React from "react";

export const InProgressCasesSection = (): JSX.Element => {
  const reportedByData = [
    "Darrell Steward",
    "Marvin McKinney",
    "Courtney Henry",
    "Kristin Watson",
    "Darlene Robertson",
  ];

  return (
    <div className="w-full max-w-[142px]">
      <div className="[font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal] mb-3">
        Reported By
      </div>

      <div className="flex flex-col space-y-3">
        {reportedByData.map((name, index) => (
          <div
            key={index}
            className="[font-family:'Poppins',Helvetica] font-normal text-[#080f20] text-sm tracking-[0] leading-[normal]"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
};
