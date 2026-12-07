import React, { useContext, useEffect, useState } from "react";
import { IoClose } from "react-icons/io5/index.js";
import ContactFormTab from "../ContactFormTab/ContactFormTab";
import SkillsTab from "../SkillsTab/SkillsTab";
import AboutMeTab from "../AboutMeTab/AboutMeTab";
import { UserContext } from "@/pages/_app";
import { Fredoka } from "@/components/fonts";

function DetailsContainer({ likes }) {
  const [overlape, setOverlape] = useState({
    frontTab: 0,
    BehindTab: 1,
    contactTab: 0,
  });
  const { tabs, setActiveTab } = useContext(UserContext);

  useEffect(() => {
    setActiveTab("about-me");
  }, [setActiveTab]);

  return (
    <div
      ref={tabs}
      className="w-full flex flex-col justify-center items-center my-[200px] mb-[100px] max-[600px]:mt-[50px] max-[600px]:mb-[100px] [filter:drop-shadow(0px_0px_26px_rgb(0_0_0_/_0.4))]"
    >
      <div className="h-[60px] w-[80%] flex flex-row text-[calc(11px+0.6vw)] text-[#383f54]">
        <div
          id="aboutMe"
          className="relative w-[160px] h-full border-[5px] border-[#3a4156] rounded-t-[25px] border-b-0"
        >
          <div
            onClick={() => {
              setOverlape({ BehindTab: 1 });
              setActiveTab("about-me");
            }}
            style={{ zIndex: overlape.BehindTab }}
            className="absolute left-0 top-0 w-full h-[110%] bg-[#ef787d] rounded-t-[20px] flex justify-evenly items-center opacity-100 hover:cursor-pointer"
          >
            <div
              className={`text-[#383f54] ml-[10px] flex items-center leading-normal ${Fredoka.className}`}
            >
              About Me
            </div>
            <div className="flex justify-center">
              <IoClose className="Icon" size={20} />
            </div>
          </div>
        </div>
        <div
          id="skills"
          className="relative w-[150px] h-full border-[5px] border-[#3a4156] rounded-t-[25px] border-b-0"
        >
          <div
            onClick={() => {
              setOverlape({ frontTab: 1 });
              setActiveTab("skills");
            }}
            style={{ zIndex: overlape.frontTab }}
            className="absolute left-0 top-0 w-full h-[113%] rounded-t-[20px] flex justify-between items-center opacity-100 hover:cursor-pointer bg-[#f7f0e6] bg-skills-grid"
          >
            <div
              className={`text-[#383f54] ml-[10px] flex items-center leading-normal ${Fredoka.className}`}
            >
              Skills
            </div>
            <div className="flex justify-center">
              <IoClose className="Icon" size={20} />
            </div>
          </div>
        </div>
        <div
          id="contactMe"
          className="relative w-[160px] h-full border-[5px] border-[#3a4156] rounded-t-[25px] border-b-0 cursor-pointer"
        >
          <div
            onClick={() => {
              setOverlape({ contactTab: 1 });
              setActiveTab("contact-me");
            }}
            style={{ zIndex: overlape.contactTab }}
            className="absolute w-full h-[110%] rounded-t-[21px] bg-[#faebd7] border-b-0 flex justify-evenly items-center"
          >
            <div
              className={`text-[#383f54] ml-[10px] flex items-center leading-normal ${Fredoka.className}`}
            >
              Contact Me
            </div>
            <div className="flex justify-center">
              <IoClose className="Icon" size={20} />
            </div>
          </div>
        </div>
      </div>

      {(function () {
        switch (true) {
          case overlape.frontTab === 1:
            return <SkillsTab />;
          case overlape.BehindTab === 1:
            return <AboutMeTab setOverlape={setOverlape} likes={likes} />;
          case overlape.contactTab === 1:
            return <ContactFormTab />;
        }
      })()}
    </div>
  );
}

export default DetailsContainer;
