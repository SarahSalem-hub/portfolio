import React, { useContext, useEffect, useState } from "react";
import FolderIcon from "./FolderIcon/FolderIcon.jsx";
import { DataContext } from "@/pages";
import Image from "next/image";
import { WidgetsComps } from "./WidgetsComps/WidgetsComps.jsx";
import { sacramento, pS2P } from "@/components/fonts";
import WindowLayout from "./WindowLayout/WindowLayout.jsx";
import { filterFolders } from "./WindowLayout/helpers.jsx";

const IntroSection = () => {
  const [openedWindow, setOpenedWindow] = useState(false);
  const [folderIndex, setFolderiIndex] = useState("");
  const { folders, resumePreviewUrl } = useContext(DataContext);
  const [windowsArray, setWindowsArray] = useState([]);

  useEffect(() => {
    if (folderIndex) {
      setWindowsArray((prevArray) =>
        Array.from(new Set([...prevArray, folderIndex]))
      );
    }
  }, [folderIndex]);

  return (
    <div className="w-full flex justify-center h-[80vh] min-[1025px]:h-[600px] mt-[146px] relative max-[1024px]:h-full max-[1024px]:mt-[20px] max-[1024px]:pt-[152px] max-[700px]:flex max-[700px]:flex-col max-[700px]:pt-[132px]">
      <div
        id="intro"
        className="w-full h-full flex justify-center max-w-[1500px] gap-x-[30px] gap-y-[40px] relative max-[1024px]:flex-col-reverse max-[1024px]:items-center"
      >
        <div className="flex-[3] flex flex-col items-center justify-center [text-shadow:4px_5px_6px_rgb(0_0_0_/_20%)] text-[#383f54] tracking-[8px] max-[1024px]:text-center">
          <div
            className="w-[40%] flex flex-col max-[700px]:w-[60%]"
            onClick={() => setOpenedWindow(false)}
          >
            <div className="relative">
              <div className="text-center text-[calc(10px+0.2vw)]">
                Hello, I&apos;m
              </div>

              <h1
                style={{ fontFamily: sacramento.style.fontFamily }}
                className="text-[calc(14px+2.5vw)] my-[10px] mb-[5px] max-[700px]:tracking-[5px] max-[700px]:font-extrabold"
              >
                Sarah Salem
              </h1>
            </div>

            <div
              className={`text-[calc(8px+0.07vw)] mb-[30px] tracking-[4px] leading-[35px] max-[600px]:tracking-[1px] max-[600px]:font-thin max-[600px]:leading-[18px] ${pS2P.className}`}
            >
              A Front-End Web Developer
            </div>

            <div
              className={`text-[calc(7.3px+0.4vw)] mt-[40px] mb-[30px] tracking-normal leading-[35px] max-[600px]:tracking-[1px] max-[600px]:font-thin max-[600px]:leading-[18px] ${pS2P.className}`}
            >
              A<span className="inline text-[#ce7e31]"> Software Engineer</span>{" "}
              and a recent{" "}
              <div className="inline-block px-[5px] justify-center w-[30px] h-[20px] max-[700px]:p-0 max-[700px]:w-[15px] max-[700px]:h-[17px]">
                <Image
                  width="20"
                  height="20"
                  src="https://img.icons8.com/color/96/000000/student-female.png"
                  alt="student-female"
                />
              </div>{" "}
              from the frontend bootcamp at{" "}
              <a
                href="https://www.re-coded.com/"
                target="_blank"
                style={{ color: "#fb5456" }}
              >
                <span className="inline text-[#fb5456]">Re:Coded</span>
              </a>{" "}
              ,this is my portfolio that I&apos;ve made and I&apos;m looking
              forward to enhance it{" "}
              <div className="inline-block px-[5px] justify-center w-[30px] h-[20px] max-[700px]:p-0 max-[700px]:w-[15px] max-[700px]:h-[17px]">
                <Image
                  width={100}
                  height={100}
                  src="https://img.icons8.com/color/48/maintenance.png"
                  alt="maintenance"
                />
              </div>{" "}
              and fill it with my future projects
              <div className="inline-block px-[5px] justify-center w-[30px] h-[20px] max-[700px]:p-0 max-[700px]:w-[15px] max-[700px]:h-[17px]">
                <Image
                  width="25"
                  height="25"
                  src="https://img.icons8.com/color/48/sparkling.png"
                  alt="sparkling"
                />
              </div>
              .
            </div>
          </div>
          <div className="h-full absolute right-0 z-0 max-[1024px]:relative max-[1024px]:w-full max-[1024px]:flex max-[1024px]:flex-row max-[1024px]:justify-center max-[1024px]:items-center">
            <div className="[direction:rtl] h-[calc(100%-50px)] flex flex-wrap flex-col gap-[10px] py-[10px] pr-[10px] content-start max-[1024px]:w-full max-[1024px]:h-[400px] max-[1024px]:p-0 max-[1024px]:m-0 max-[1024px]:gap-0 max-[1024px]:justify-start max-[1024px]:content-center">
              {folders.map((folder) => {
                return (
                  <FolderIcon
                    key={folder.id}
                    folder={folder}
                    setOpenedWindow={setOpenedWindow}
                    setFolderiIndex={setFolderiIndex}
                  />
                );
              })}
            </div>
          </div>
        </div>
        {openedWindow && (
          <WindowLayout
            selectedObj={filterFolders(folders, folderIndex)}
            foldersContentAndInfo={folders}
            setOpenedWindow={setOpenedWindow}
            windowsArray={windowsArray}
            resumePreviewUrl={resumePreviewUrl}
          />
        )}
      </div>
      <WidgetsComps />
    </div>
  );
};

export default IntroSection;
