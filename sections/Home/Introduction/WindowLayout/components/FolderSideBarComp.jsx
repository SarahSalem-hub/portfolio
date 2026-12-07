import React from "react";
import { IoClose } from "react-icons/io5/index.js";

const FolderSideBarComp = ({
  onMouseDown,
  setOpenedWindow,
  filterFolders,
  setSelectedFolderInNavigation,
  foldersContentAndInfo,
  selectedFolderInNavigation,
}) => {
  return (
    <div className="h-full rounded-l-[inherit] flex flex-col">
      <FolderClosingSection
        onMouseDown={onMouseDown}
        setOpenedWindow={setOpenedWindow}
      />
      <SideBar
        filterFolders={filterFolders}
        setSelectedFolderInNavigation={setSelectedFolderInNavigation}
        foldersContentAndInfo={foldersContentAndInfo}
        selectedFolderInNavigation={selectedFolderInNavigation}
      />
    </div>
  );
};

export default FolderSideBarComp;

const FolderClosingSection = ({ onMouseDown, setOpenedWindow }) => {
  return (
    <div
      onMouseDown={onMouseDown}
      className="group w-full h-[10%] rounded-tl-[inherit] rounded-tr-[inherit] flex justify-start items-center px-[10px] bg-[rgba(255,255,255,0.168)] backdrop-blur-[5px]"
    >
      <div
        style={{ backgroundColor: "var(--primaryGrey)" }}
        onClick={() => setOpenedWindow(false)}
        className="w-[13px] h-[13px] rounded-full flex justify-center items-center m-[5px] [&>div:first-child]:hidden group-hover:[&>div:first-child]:inline-block max-[700px]:[&>div:first-child]:inline-block [&>div:first-child]:cursor-pointer"
      >
        <div>
          <IoClose color="#FFF8D1" size={12} />
        </div>
      </div>
      <div
        style={{ backgroundColor: "var(--secondaryRosyPink)" }}
        className="w-[13px] h-[13px] rounded-full flex justify-center items-center m-[5px] max-[700px]:hidden"
      >
        {" "}
      </div>
      <div
        style={{ backgroundColor: "var(--secondaryPeachOrange)" }}
        className="w-[13px] h-[13px] rounded-full flex justify-center items-center m-[5px] max-[700px]:hidden"
      >
        {" "}
      </div>
    </div>
  );
};

const SideBar = ({
  filterFolders,
  setSelectedFolderInNavigation,
  foldersContentAndInfo,
  selectedFolderInNavigation,
}) => {
  return (
    <div className="py-[16px] px-[8px] flex flex-col justify-start items-start h-full bg-[rgba(255,255,255,0.168)]">
      {foldersContentAndInfo.map((folder) => {
        if (!folder.swipeToSection) {
          const isSelected =
            folder.id ===
            filterFolders(foldersContentAndInfo, selectedFolderInNavigation).id;
          return (
            <div
              key={folder.id}
              className={`w-full p-[5px] text-[16px] flex whitespace-nowrap cursor-pointer max-[700px]:w-[60px] max-[700px]:overflow-hidden max-[700px]:text-ellipsis ${
                isSelected ? "text-[#c02e35]" : "text-[#0000008e]"
              }`}
              onClick={() => setSelectedFolderInNavigation(folder.id)}
            >
              {folder.name}
            </div>
          );
        } else {
          return null;
        }
      })}
    </div>
  );
};
