import React from "react";
import { SkillsInfo } from "../DetailsContainer/SkillsInfo";
import { Fredoka } from "@/components/fonts";

function SkillsTab() {
  return (
    <div className="pt-[30px] px-0 pb-[87px] w-[80%] border-[5px] border-[#3a4156] flex flex-col justify-start items-center rounded-tr-[25px] rounded-br-[25px] rounded-bl-[25px] relative bg-[#f7f0e6] bg-skills-grid opacity-100 max-[600px]:rounded-tr-none max-[600px]:rounded-b-[25px]">
      <div className="w-[95%] pb-[20px] flex justify-start">
        <div
          className={`text-[calc(12px+1vw)] text-[#383f54] ml-[10px] flex items-center ${Fredoka.className}`}
        >
          what I&apos;m using to code with?
        </div>
      </div>
      <div className="w-[95%] border-[5px] border-[#3a4156] bg-[#fde3c6] py-[100px] px-[30px] grid gap-x-[50px] gap-y-[43px] justify-center [grid-template-columns:repeat(auto-fit,173px)] max-[600px]:py-[50px] max-[600px]:px-[10px] max-[600px]:h-[350px] max-[600px]:overflow-y-scroll">
        {SkillsInfo.map((info) => {
          return (
            <div
              className="flex flex-col justify-center items-center"
              key={info.name}
            >
              <div
                className={`text-[calc(20px+0.4vw)] text-[#383f54] ml-0 flex items-center leading-normal ${Fredoka.className}`}
              >
                {info.name}
              </div>
              <div
                key={info.id}
                className="group w-[11vmax] min-w-[140px] h-[9vmax] min-h-[115px] relative [&:hover_#item]:animate-swing"
              >
                <div className="bg-[#c6988c] border-[3px] border-black rounded-[20px] w-[80%] h-full right-[26px] absolute z-0 [box-shadow:13px_10px_0_#252830] flex justify-center items-center">
                  <div className="bg-[#edd3be] rounded-[20px] border-2 border-black w-[90%] h-[90%] z-[2] absolute flex justify-center items-center">
                    <div className="z-[3] absolute w-full h-full right-[4px] -top-[1px] border-r-[3px] border-r-[rgba(255,255,255,0.43)] rounded-[20px]"></div>
                    <img
                      id="item"
                      src={info.logo}
                      alt="polygon"
                      className="w-[80px] h-[80px] [filter:drop-shadow(3px_5px_2px_rgb(0_0_0_/_0.4))]"
                    />

                    <div className="z-[2] absolute rounded-l-[20px] border-r-0 w-full h-[104%]">
                      <img
                        src="/assets/images/triangle.svg"
                        alt="polygon"
                        className="absolute w-[2vw] min-w-[30px] opacity-50 top-[15px] left-[9px] z-20"
                      />
                      <img
                        src="/assets/images/triangle.svg"
                        alt="polygon"
                        className="absolute w-[29px] opacity-70 bottom-[13px] right-[10px] z-10 rotate-[173deg]"
                      />
                      <img
                        src="/assets/images/Ellipse.svg"
                        alt="ellipse"
                        className="absolute w-[20px] opacity-50 top-[38%] left-[20%] z-10"
                      />
                      <img
                        src="/assets/images/Ellipse.svg"
                        alt="ellipse"
                        className="absolute w-[20px] opacity-70 bottom-[20px] right-[34px] z-10 rotate-[179deg]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SkillsTab;
