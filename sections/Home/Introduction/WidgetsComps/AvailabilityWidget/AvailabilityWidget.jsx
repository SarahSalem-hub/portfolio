import React from "react";
import { Fredoka, ShantellSans } from "@/components/fonts";

const AvailabilityWidget = () => {
  return (
    <div className="flex justify-start items-end relative [filter:drop-shadow(-1px_0px_20px_rgba(0,0,0,0.1))]">
      <div className="w-[19px] h-[19px] bg-[#3AB67D] rounded-full [box-shadow:0px_0px_11px_0px_#44950a] shrink-0 absolute -top-[2px] left-[8px] z-[2] min-[701px]:max-[1024px]:w-[15px] min-[701px]:max-[1024px]:h-[15px] min-[701px]:max-[1024px]:top-0 min-[701px]:max-[1024px]:left-[7px] max-[700px]:w-[13px] max-[700px]:h-[13px] max-[700px]:top-[2px] max-[700px]:left-[9px]"></div>

      <div className="h-fit rounded-[16px] p-[15px] pl-[40px] flex flex-row justify-start items-start shrink-0 bg-[rgb(251,239,223)] backdrop-blur-[5px] border border-l-0 border-[rgba(255,255,255,0.3)] relative [mask:radial-gradient(19px_18px_at_7%_10%,#0000_98%,#af2d2d)] [-webkit-mask:radial-gradient(19px_18px_at_7%_10%,#0000_98%,#af2d2d)] [filter:drop-shadow(-1px_0px_20px_rgba(0,0,0,0.1))] max-[900px]:w-fit max-[900px]:h-fit max-[900px]:flex-row max-[900px]:p-[10px] max-[900px]:pl-[30px]">
        <div className="flex flex-col justify-start items-start gap-[2px] max-[900px]:translate-y-0">
          <p
            className={`text-[15px] text-[#30333A] pl-[10px] tracking-[1px] m-0 max-[900px]:text-[11px] ${Fredoka.className}`}
          >
            {"Available"}
          </p>
          <p
            style={{ fontFamily: ShantellSans.style.fontFamily }}
            className="text-[12px] text-[#7a7a7a] pl-[10px] font-normal tracking-[1px] m-0 max-[900px]:text-[9px]"
          >
            {"Ready for new challenges!"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AvailabilityWidget;
