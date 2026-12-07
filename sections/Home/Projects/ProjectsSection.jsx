import React, { useContext, useRef, useState } from "react";
import { FcOpenedFolder } from "react-icons/fc/index.js";
import SingleProjectComp from "./SingleProject";
import { UserContext } from "@/pages/_app";
import { Fredoka } from "@/components/fonts";

const ProjectsSection = ({ projects }) => {
  console.log("projectss", projects);
  const [projectsCount, setProjectsCount] = useState(2);
  const scrollToRef = useRef();
  const { projectSection } = useContext(UserContext);

  const sortedProjects = projects?.sort((a, b) => {
    if (a.priority < b.priority) {
      return -1;
    } else if (a.priority > b.priority) {
      return 1;
    } else return 0;
  });

  return (
    <div
      ref={projectSection}
      id="projects"
      className="w-full flex flex-col justify-center items-center"
    >
      <div className="w-full p-[20px] flex justify-center h-full relative [filter:drop-shadow(6px_5px_5px_rgba(0,0,0,0.5))]">
        <p
          className={`text-[25px] text-[#383f54] z-[1] absolute ${Fredoka.className}`}
        >
          {" "}
          My Projects{" "}
        </p>
        <FcOpenedFolder size={100} />
      </div>

      <div
        ref={scrollToRef}
        className="w-[90%] h-[60%] grid grid-cols-2 max-[740px]:grid-cols-1 place-items-center gap-[30px] pb-[80px]"
      >
        {sortedProjects?.length === 0
          ? [...Array(projectsCount)].map((project, index) => {
            return <SingleProjectComp key={index} />;
          })
          : sortedProjects?.map((project) => {
            return (
              <SingleProjectComp
                key={project.id}
                id={project.id}
                name={project.name}
                image={project.image}
                description={project.description}
                github={project.github}
                link={project.link}
                priority={project.priority}
              />
            );
          })}
      </div>
    </div>
  );
};

export default ProjectsSection;
