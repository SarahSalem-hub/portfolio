import React from "react";
import { FcOpenedFolder } from "react-icons/fc/index.js";

const FolderIcon = ({ folder, setOpenedWindow, setFolderiIndex }) => {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId)?.firstChild;
    if (section) {
      const yOffset = -150; // Offset to shift from the top
      const yPosition =
        section.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: yPosition, behavior: "smooth" });

      setTimeout(() => {
        section.click();
      }, 500); // Adjust the timeout if needed
    } else {
      console.log("Section not found");
    }
  };

  const swipeOrOpenWindowChecker = (folder) => {
    if (folder.swipeToSection) {
      scrollToSection(folder.swipeToSection);
    } else 0;
  };

  return (
    <div
      id={folder.id}
      className="w-[120px] flex flex-col justify-start items-center pb-[5px] hover:bg-[#ff000042] hover:rounded-[15px] max-[700px]:w-[80px] max-[700px]:h-min cursor-pointer"
      onClick={() => {
        swipeOrOpenWindowChecker(folder);
        setOpenedWindow(folder.swipeToSection ? false : true);
        setFolderiIndex(folder.id);
      }}
    >
      {folder.swipeToSection ? (
        <div className="[&_svg]:w-[70px] max-[700px]:[&_svg]:w-[50px] relative [&_img]:w-[17px] [&_img]:h-[17px] [&_img]:absolute [&_img]:bottom-[12px] [&_img]:left-0 max-[700px]:[&_img]:bottom-[20px]">
          <FcOpenedFolder size={90} />
          <img src="./assets/images/shortcut.png" alt="" />
        </div>
      ) : (
        <div className="[&_svg]:w-[70px] max-[700px]:[&_svg]:w-[50px]">
          <FcOpenedFolder size={90} />
        </div>
      )}

      <p className="text-[14px] text-[#595378] text-center tracking-[0.5px] font-bold max-[700px]:text-[12px] max-[700px]:whitespace-nowrap">
        {folder.name}
      </p>
    </div>
  );
};

export default FolderIcon;
