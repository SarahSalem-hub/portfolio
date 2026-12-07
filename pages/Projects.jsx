import ProjectsSection from "@/sections/Home/Projects/ProjectsSection";
import React from "react";

function Projects() {
  return (
    <div className="bg-[#faebd7] border-l-[6px] border-r-[6px] border-primaryGrey rounded-t-[2%] flex justify-center flex-col items-center">
      <div className="w-full flex flex-col justify-center items-center max-w-[1500px] h-full">
        <ProjectsSection />
      </div>
    </div>
  );
}

export default Projects;
