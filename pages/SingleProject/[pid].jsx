import { db, fetchProjects } from "@/utils/firebase";
import { Divider } from "@mui/material";
import { doc, getDoc } from "firebase/firestore";
import Link from "next/link";
import React from "react";
import { Syncopatee } from "@/components/fonts";

const SingleProject = ({ project }) => {
  return (
    <div className="bg-[#faebd7] border-l-[6px] border-r-[6px] border-primaryGrey rounded-t-[2%] flex justify-center flex-col items-center">
      <div className="w-full flex flex-col justify-center items-center max-w-[1500px] h-full">
        <div className="w-full h-screen flex justify-center items-center mt-[20px] max-[950px]:mt-[130px] max-[950px]:h-full max-[950px]:pb-[50px]">
          <div className="w-[80%] flex items-center gap-[50px] max-[950px]:flex-col">
            <div className="w-full max-w-[500px] flex flex-[2] justify-start flex-col [text-shadow:4px_5px_6px_rgb(0_0_0_/_20%)]">
              <h1
                className={`text-[30px] text-[#c6324dfc] font-bold ${Syncopatee.className}`}
              >
                {project.name}
              </h1>
              <Divider
                variant="middle"
                sx={{ borderBottomWidth: 2, marginLeft: 0 }}
              />
              <div className="w-full pt-0 pr-[20px] pb-[20px] pl-[5px] flex justify-between">
                {project.year ? project.year : "2023"}
              </div>
              <div className="w-full p-[4px] [overflow-wrap:break-word] text-[calc(15px+0.3vw)] font-tomorrow text-[#3a4156d1] leading-[1.75]">
                {project.description}
              </div>
              <div className="w-[90%] mt-[25px] flex flex-wrap gap-[10px]">
                {project &&
                  project.skills?.map((skill) => {
                    return (
                      <div
                        key={skill}
                        className="bg-[#3a4156] rounded-[7px] text-white w-fit text-[calc(12px+0.2vw)] py-[5px] px-[7px] [filter:drop-shadow(5px_1px_4px_#b6b5b5)]"
                      >
                        {skill}
                      </div>
                    );
                  })}
              </div>
            </div>
            <div className="w-full flex-[2] flex items-center">
              <Link href={project.link ? project.link : "#"} target="_blank">
                <img
                  src={project.image}
                  alt="Project pic"
                  className="w-full rounded-[25px] [filter:drop-shadow(12px_10px_4px_#b6b5b5)] hover:cursor-pointer"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProject;

export async function getStaticPaths() {
  const projects = await fetchProjects();

  const paths = projects.map((project) => ({
    params: {
      pid: project.id,
    },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const docRef = doc(db, "projects", params.pid);
  const data = await getDoc(docRef);
  const SingleProData = data.data();

  return {
    props: {
      project: SingleProData,
    },
  };
}
