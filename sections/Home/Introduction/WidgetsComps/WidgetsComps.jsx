import React from "react";
import Clock from "./ClockWidget/Clock";
import AvailabilityWidget from "./AvailabilityWidget/AvailabilityWidget";

export const WidgetsComps = () => {
  return (
    <div className="w-[20%] flex flex-col absolute left-[clamp(35px,7vw,80px)] top-[50px] gap-[20px] min-[701px]:max-[1024px]:mt-[40px] min-[701px]:max-[1024px]:w-[90%] min-[701px]:max-[1024px]:flex-row min-[701px]:max-[1024px]:justify-between min-[701px]:max-[1024px]:items-center max-[700px]:w-[90%] max-[700px]:self-center max-[700px]:flex-row max-[700px]:justify-center max-[700px]:items-start max-[700px]:flex-wrap max-[700px]:static">
      <Clock />
      <AvailabilityWidget />
    </div>
  );
};
