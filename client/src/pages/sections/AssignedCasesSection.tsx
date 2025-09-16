import React from "react";

export const AssignedCasesSection = (): JSX.Element => {
  const caseIds = ["Case-001", "Case-002", "Case-003", "Case-004", "Case-005"];

  return (
    <div className="flex flex-col space-y-3 w-full">
      <div className="[font-family:'Poppins',Helvetica] font-medium text-[#080f20] text-sm tracking-[0] leading-[normal]">
        Case ID
      </div>

      {caseIds.map((caseId, index) => (
        <div
          key={index}
          className="[font-family:'Poppins',Helvetica] font-normal text-[#080f20] text-sm tracking-[0] leading-[normal]"
        >
          {caseId}
        </div>
      ))}
    </div>
  );
};
