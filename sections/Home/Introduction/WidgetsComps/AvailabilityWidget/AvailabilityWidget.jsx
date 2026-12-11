import React from "react";
import { Fredoka, ShantellSans } from "@/components/fonts";

const AvailabilityWidget = () => {
  return (
    <div class="card [filter:drop-shadow(-1px_0px_20px_rgba(0,0,0,0.1))] bg-[rgb(251,239,223)]">

      <span class="check bg-[#3AB67D] [box-shadow:0px_0px_11px_0px_#3ac160]" aria-hidden="true"></span>
      <div class="content">
        <p className={`text-[15px] text-[#30333A] pl-[4px] tracking-[1px] m-0 max-[900px]:text-[11px] ${Fredoka.className}`}>
          Available
        </p>
        <p
          style={{ fontFamily: ShantellSans.style.fontFamily }}
          className="text-[12px] text-[#7a7a7a] pl-[4px] font-normal tracking-[1px] m-0 max-[900px]:text-[9px]"
        >
          Ready for new challenges!
        </p>
      </div>
    </div>
  );
};

export default AvailabilityWidget;
