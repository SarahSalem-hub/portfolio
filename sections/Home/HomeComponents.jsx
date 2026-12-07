import React, { useEffect } from "react";

import IntroSection from "./Introduction/IntroSection";
import ProjectsSection from "@/sections/Home/Projects/ProjectsSection";
import DetailsContainer from "./details/DetailsContainer/DetailsContainer";
import ToBeContinued from "../Layout/ToBeContinued/ToBeContinued";

const HomeComponents = ({ projects, likes }) => {
  console.log(projects, likes);
  useEffect(() => {}, [projects]);

  return (
    <div className="bg-[#faebd7] border-l-[6px] border-r-[6px] border-primaryGrey rounded-t-[2%] flex justify-center flex-col items-center">
      <div className="w-full flex flex-col justify-center items-center max-w-[1500px] h-full">
        <IntroSection />
        <DetailsContainer likes={likes} />
        <ProjectsSection projects={projects} />
      </div>
      <ToBeContinued />
    </div>
  );
};

export default HomeComponents;
