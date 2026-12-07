import React from "react";
import useClock from "@/hooks/useClock";
import { Edu } from "@/components/fonts";

const Clock = () => {
  const { hours, minutes, amPm, weekday, day, month } = useClock();

  return (
    <div className="w-[14rem] h-[140px] flex flex-col justify-center items-center gap-x-[7px] gap-y-[18px] bg-[rgba(255,255,255,0.2)] rounded-[16px] [box-shadow:-1px_0px_20px_5px_rgba(0,0,0,0.1)] backdrop-blur-[5px] border border-[rgba(255,255,255,0.3)] shrink-0 max-[900px]:w-max max-[900px]:h-fit max-[900px]:flex-row max-[900px]:p-[10px] max-[900px]:items-end">
      <div
        className={`text-[40px] text-[#fb5456] font-medium flex justify-center items-start gap-x-[7px] gap-y-0 max-[900px]:text-[25px] ${Edu.className}`}
      >
        {hours}: {minutes}
        <p
          className={`text-[10px] text-[#351a8d] max-[900px]:text-[7px] ${Edu.className}`}
        >
          {amPm}
        </p>
      </div>
      <div className={`text-[20px] max-[900px]:text-[13px] ${Edu.className}`}>
        {`${weekday}, ${day} ${month}`}
      </div>
    </div>
  );
};

export default Clock;
