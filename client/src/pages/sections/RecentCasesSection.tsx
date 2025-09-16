import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export const RecentCasesSection = (): JSX.Element => {
  const yAxisLabels = [
    { value: "100", top: "top-0" },
    { value: "80", top: "top-[45px]" },
    { value: "60", top: "top-[90px]" },
    { value: "40", top: "top-[135px]" },
    { value: "20", top: "top-[180px]" },
  ];

  const chartData = [
    {
      date: "Sept 10",
      left: "left-16",
      containerHeight: "h-[170px]",
      containerTop: "top-[74px]",
      activeCases: { height: "h-[105px]", top: "top-[65px]" },
      resolvedCases: { height: "h-[170px]", top: "top-0" },
      overdueCases: { height: "h-[109px]", top: "top-[61px]" },
    },
    {
      date: "Sept 11",
      left: "left-[140px]",
      containerHeight: "h-[130px]",
      containerTop: "top-[114px]",
      activeCases: { height: "h-[29px]", top: "top-[101px]" },
      resolvedCases: { height: "h-[130px]", top: "top-0" },
      overdueCases: { height: "h-[130px]", top: "top-0" },
    },
    {
      date: "Sept 12",
      left: "left-[214px]",
      containerHeight: "h-[180px]",
      containerTop: "top-16",
      activeCases: { height: "h-[180px]", top: "top-0" },
      resolvedCases: { height: "h-[27px]", top: "top-[153px]" },
      overdueCases: { height: "h-[27px]", top: "top-[153px]" },
    },
    {
      date: "Sept 13",
      left: "left-[289px]",
      containerHeight: "h-[67px]",
      containerTop: "top-[177px]",
      activeCases: { height: "h-[67px]", top: "top-0" },
      resolvedCases: { height: "h-[23px]", top: "top-11" },
      overdueCases: { height: "h-[23px]", top: "top-11" },
    },
    {
      date: "Sept 14",
      left: "left-[365px]",
      containerHeight: "h-[150px]",
      containerTop: "top-[94px]",
      activeCases: { height: "h-[127px]", top: "top-[23px]" },
      resolvedCases: { height: "h-[150px]", top: "top-0" },
      overdueCases: { height: "h-[150px]", top: "top-0" },
    },
    {
      date: "Sept 15",
      left: "left-[442px]",
      containerHeight: "h-[180px]",
      containerTop: "top-16",
      activeCases: { height: "h-[180px]", top: "top-0" },
      resolvedCases: { height: "h-[79px]", top: "top-[101px]" },
      overdueCases: { height: "h-[79px]", top: "top-[101px]" },
    },
    {
      date: "Sept 16",
      left: "left-[520px]",
      containerHeight: "h-[145px]",
      containerTop: "top-[99px]",
      activeCases: { height: "h-[79px]", top: "top-[66px]" },
      resolvedCases: { height: "h-[145px]", top: "top-0" },
      overdueCases: { height: "h-[145px]", top: "top-0" },
    },
  ];

  const legendItems = [
    { label: "Active Cases", color: "bg-[#0079dd]" },
    { label: "Resolved Cases", color: "bg-[#21a15b]" },
    { label: "Overdue Cases", color: "bg-[#c20808]" },
  ];

  const channelData = [
    {
      label: "Email",
      value: "12",
      width: "w-[53px]",
      color: "bg-lightchartrose",
    },
    {
      label: "Web Forms",
      value: "50",
      width: "w-[71px]",
      color: "bg-[#ff9800]",
    },
  ];

  return (
    <div className="flex gap-4 w-full">
      <Card className="flex-1 bg-white rounded-xl">
        <CardContent className="p-5 relative h-[317px]">
          <div className="flex items-center gap-[21px] mb-8">
            <h3 className="[font-family:'Poppins',Helvetica] font-medium text-black-60 text-sm tracking-[0] leading-[normal]">
              Cases Progress Overview - Last 07 Days
            </h3>
          </div>

          <div className="absolute w-7 h-[197px] top-14 left-5">
            {yAxisLabels.map((label, index) => (
              <div
                key={index}
                className={`${label.top} absolute left-0 [font-family:'Poppins',Helvetica] font-normal text-[#969ba0] text-[11px] tracking-[0] leading-[normal] ${index > 0 ? "text-right" : ""}`}
              >
                {label.value}
              </div>
            ))}
          </div>

          {chartData.map((data, index) => (
            <div
              key={index}
              className={`absolute w-[38px] ${data.containerHeight} ${data.containerTop} ${data.left}`}
            >
              <div
                className={`absolute w-2.5 ${data.activeCases.height} ${data.activeCases.top} left-0 bg-[#0079dd] rounded-[50px]`}
              />
              <div
                className={`absolute w-2.5 ${data.resolvedCases.height} ${data.resolvedCases.top} left-3.5 bg-[#21a15b] rounded-[50px]`}
              />
              <div
                className={`absolute w-2.5 ${data.overdueCases.height} ${data.overdueCases.top} left-7 bg-[#c20808] rounded-[50px]`}
              />
            </div>
          ))}

          {chartData.map((data, index) => (
            <div
              key={`date-${index}`}
              className={`absolute top-[255px] ${data.left} [font-family:'Poppins',Helvetica] font-normal text-[#969ba0] text-[11px] text-right tracking-[0] leading-[normal]`}
            >
              {data.date}
            </div>
          ))}

          <div className="absolute w-[352px] h-[17px] top-[291px] left-[119px] flex gap-[28px]">
            {legendItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className={`w-3 h-3 ${item.color} rounded-sm`} />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#081021] text-[11px] tracking-[0] leading-[normal]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="w-[254px] bg-lightbasesurface rounded-xl overflow-hidden">
        <CardContent className="p-0 relative h-[317px]">
          <div className="absolute w-[254px] h-[217px] -top-0.5 left-0">
            <div className="absolute w-[254px] h-[214px] top-0 left-0">
              <div className="absolute w-[114px] h-[114px] top-12 left-[70px]">
                <div className="relative h-[114px]">
                  <img
                    className="absolute w-[57px] h-[94px] top-0 left-[57px]"
                    alt="Slice"
                    src="/figmaAssets/slice-1.svg"
                  />
                  <img
                    className="absolute w-16 h-[31px] top-[83px] left-[41px]"
                    alt="Slice"
                    src="/figmaAssets/slice-2.svg"
                  />
                  <img
                    className="absolute w-[106px] h-[114px] top-0 left-0"
                    alt="Sllice"
                    src="/figmaAssets/sllice-3.svg"
                  />
                  <div className="absolute top-11 left-11 [font-family:'Poppins',Helvetica] font-normal text-lightbasechart-title text-[22px] text-center tracking-[0] leading-6 whitespace-nowrap">
                    62
                  </div>
                </div>
              </div>
              <div className="absolute top-[13px] left-[19px] [font-family:'Poppins',Helvetica] font-medium text-[#2e2a2a] text-sm tracking-[0] leading-[normal]">
                Cases By Channels
              </div>
            </div>

            <div className="flex w-[206px] h-8 items-center justify-center gap-3 pt-2 pb-4 px-0 absolute top-[181px] left-6 bg-lightbasesurface">
              <div className="relative flex-1 mt-[-7.00px] mb-[-5.00px] font-chart-subtitle font-[number:var(--chart-subtitle-font-weight)] text-lightbasechart-subtitle text-[length:var(--chart-subtitle-font-size)] tracking-[var(--chart-subtitle-letter-spacing)] leading-[var(--chart-subtitle-line-height)] [font-style:var(--chart-subtitle-font-style)]">
                Email
              </div>
              <div className="relative w-fit mt-[-7.00px] mb-[-5.00px] font-chart-subtitle font-[number:var(--chart-subtitle-font-weight)] text-lightbasechart-subtitle text-[length:var(--chart-subtitle-font-size)] text-right tracking-[var(--chart-subtitle-letter-spacing)] leading-[var(--chart-subtitle-line-height)] whitespace-nowrap [font-style:var(--chart-subtitle-font-style)]">
                12
              </div>
            </div>

            <div className="absolute w-[206px] h-1 top-[213px] left-6 bg-lightbaselight-gray rounded-[50px]">
              <div className="w-[53px] h-1 bg-lightchartrose rounded-[50px]" />
            </div>
          </div>

          <div className="absolute w-[206px] h-9 top-[227px] left-6">
            <div className="flex w-[206px] h-8 items-center justify-center gap-3 pt-2 pb-4 px-0 absolute top-0 left-0 bg-lightbasesurface">
              <div className="relative flex-1 mt-[-7.00px] mb-[-5.00px] font-chart-subtitle font-[number:var(--chart-subtitle-font-weight)] text-lightbasechart-subtitle text-[length:var(--chart-subtitle-font-size)] tracking-[var(--chart-subtitle-letter-spacing)] leading-[var(--chart-subtitle-line-height)] [font-style:var(--chart-subtitle-font-style)]">
                Web Forms
              </div>
              <div className="relative w-fit mt-[-7.00px] mb-[-5.00px] font-chart-subtitle font-[number:var(--chart-subtitle-font-weight)] text-lightbasechart-subtitle text-[length:var(--chart-subtitle-font-size)] text-right tracking-[var(--chart-subtitle-letter-spacing)] leading-[var(--chart-subtitle-line-height)] whitespace-nowrap [font-style:var(--chart-subtitle-font-style)]">
                50
              </div>
            </div>
            <div className="absolute w-[206px] h-1 top-8 left-0 bg-lightbaselight-gray rounded-[50px]">
              <div className="w-[71px] h-1 bg-[#ff9800] rounded-[50px]" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
