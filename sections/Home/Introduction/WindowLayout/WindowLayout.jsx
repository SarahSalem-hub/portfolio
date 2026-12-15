import React, { useRef, useState } from "react";
import useDraggable from "../../../../hooks/useDraggable";
import { filterFolders } from "./helpers";
import useClickOutside from "@/hooks/useClickOutside";
import FolderSideBarComp from "./components/FolderSideBarComp";
import FolderContent from "./components/FolderContent";

const WindowLayout = ({
  setOpenedWindow,
  foldersContentAndInfo,
  selectedObj,
  resumePreviewUrl,
}) => {
  const [selectedFolderInNavigation, setSelectedFolderInNavigation] = useState(
    selectedObj.id
  );
  const divRef = useRef(null);
  const clickOutside = useClickOutside(divRef, setOpenedWindow);
  const { position, onMouseDown } = useDraggable(50, 50, divRef);

  const filteredFolders = filterFolders(
    foldersContentAndInfo,
    selectedFolderInNavigation
  );

  return (
    <div
      ref={divRef}
      style={{ top: `${position.top}%`, left: `${position.left}%` }}
      className="w-[800px] h-[510px] rounded-[16px] grid grid-cols-[1fr_3fr] gap-0 fixed -translate-x-1/2 -translate-y-1/2 z-10 [box-shadow:rgba(255,255,255,0.1)_0px_1px_1px_0px_inset,rgba(50,50,93,0.25)_0px_50px_100px_-20px,rgba(0,0,0,0.3)_0px_30px_60px_-30px] max-[800px]:w-[60%] [filter:drop-shadow(0px_0px_26px_rgb(0_0_0_/_0.4))] bg-[rgba(255,255,255,0.2)] backdrop-blur-[36px] border border-[rgba(255,255,255,0.3)]"
    >
      <FolderSideBarComp
        onMouseDown={onMouseDown}
        setOpenedWindow={setOpenedWindow}
        filterFolders={filterFolders}
        setSelectedFolderInNavigation={setSelectedFolderInNavigation}
        foldersContentAndInfo={foldersContentAndInfo}
        selectedFolderInNavigation={selectedFolderInNavigation}
      />
      <FolderContent
        onMouseDown={onMouseDown}
        filteredFolders={filteredFolders}
        resumePreviewUrl={resumePreviewUrl}
      />
    </div>
  );
};

export default WindowLayout;
