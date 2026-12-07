import React, { useContext, useEffect, useState } from "react";
import { FaCode } from "react-icons/fa/index.js";
import { IoClose } from "react-icons/io5/index.js";
import { FiMinus } from "react-icons/fi/index.js";
import { UserContext } from "@/pages/_app";
import { Fredoka } from "@/components/fonts";

function WindowBarComp({ urlName, isActive, setActive, setUrlName }) {
  const { projectSection, tabs, activeTab } = useContext(UserContext);
  const [projectSectionY, setprojectSectionY] = useState();
  const [projectSectionHeight, setprojectSectionHeight] = useState();
  const [tabsY, setTabsY] = useState();
  const [tabsHeight, setTabsHeight] = useState();

  const getProjectsPosition = () => {
    const y = projectSection.current?.offsetTop;
    setprojectSectionY(y);
    const height = projectSection.current?.offsetHeight;
    setprojectSectionHeight(height);
  };
  const getTabsPosition = () => {
    const y = tabs.current?.offsetTop;
    setTabsY(y);
    const height = tabs.current?.offsetHeight;
    setTabsHeight(height);
  };

  function checkURLName() {
    if (typeof window !== "undefined") {
      if (
        window.scrollY >= projectSectionY - 150 &&
        window.scrollY <= projectSectionY + projectSectionHeight
      ) {
        setUrlName("SarahSalem.com/projects");
      } else if (
        window.scrollY >= tabsY - 300 &&
        window.scrollY <= tabsY + tabsHeight - 50
      ) {
        setUrlName(`SarahSalem.com/${activeTab}`);
      } else {
        setUrlName("SarahSalem.com");
      }
    } else {
      setUrlName("SarahSalem.com");
    }
  }

  useEffect(() => {
    window.addEventListener("scroll", checkURLName);
  }, [urlName, projectSectionY]);

  useEffect(() => {
    getProjectsPosition();
    getTabsPosition();
    window.addEventListener("scroll", getProjectsPosition);
    window.addEventListener("scroll", getTabsPosition);
  }, []);

  useEffect(() => {
    checkURLName();
  }, [activeTab]);

  return (
    <div className="z-[100] bg-[#ffc68f] px-[calc(12px+2vw)] border-[6px] border-primaryGrey w-full h-[70px] rounded-t-[20px] border-b-[6px] border-b-primaryGrey flex justify-between items-center fixed [&_svg]:w-[30px]">
      <div className="flex justify-center items-center w-full relative">
        <FaCode className="Icon" size={40} />

        <div className="flex flex-col w-full bg-white px-[5px] border-2 border-black rounded-[12px]">
          <div
            className={`text-[18px] text-[#383f54] ml-[10px] inline-block w-[191px] whitespace-nowrap max-[600px]:text-left max-[600px]:[direction:rtl] max-[600px]:text-ellipsis max-[600px]:overflow-hidden ${Fredoka.className}`}
          >
            {urlName}
          </div>
        </div>
      </div>
      <div className="flex ml-[5px]">
        <FiMinus className="Icon" size={40} />
        <IoClose className="Icon" size={40} />
      </div>
    </div>
  );
}

export default WindowBarComp;
