import React from "react";
import { GrFormNext } from "react-icons/gr/index.js";
import FileComponent from "../../FileComponent/FileComponent";
import { ListViewTable } from "./ListViewTable";

const FolderContent = ({ onMouseDown, filteredFolders, resumePreviewUrl }) => {
  return (
    <div className="h-full rounded-r-[inherit] flex flex-col overflow-hidden">
      <div
        onMouseDown={onMouseDown}
        className="h-[10%] w-full bg-[rgba(255,255,255,0.168)] backdrop-blur-[5px] rounded-tr-[inherit] flex justify-start items-center pl-[10px] text-[#0b0b0b] font-bold"
      >
        <div className="flex justify-center mr-[2px]">
          <GrFormNext size={22} color="#3a4156" />
        </div>
        {filteredFolders.name}
      </div>

      {!filteredFolders.isList ? (
        <div className="h-full grid grid-flow-row auto-rows-[120px] [grid-template-columns:repeat(auto-fill,90px)] gap-x-[15px] gap-y-[2px] p-[7px] overflow-y-auto">
          <FileComponent
            files={filteredFolders.files}
            folderName={filteredFolders.name}
            resumePreviewUrl={resumePreviewUrl}
          />
        </div>
      ) : (
        <>
          {filteredFolders.files ? (
            <div className="w-full h-full overflow-x-auto [&_table]:m-[5px_0_0_5px] [&_table]:max-w-[500px] [&_table]:w-[300px] [&_table]:overflow-x-scroll [&_table]:table-fixed [&_table]:text-left [&_thead]:sticky [&_thead]:top-0 [&_thead]:left-0 [&_thead]:z-[1] [&_thead]:bg-[rgb(214,204,192)] [&_#dividerRow]:h-[1px] [&_#dividerRow]:p-0 [&_#dividerRow]:bg-black [&_tbody]:m-[5px_0_0_5px] [&_tbody_tr:nth-child(even)]:bg-[rgba(255,255,255,0.34)] [&_tbody_tr:nth-child(even)]:rounded-[25%] [&_tbody_tr:nth-child(even)]:text-black [&_td]:py-[5px] [&_td]:px-[10px] [&_td]:h-[36px] [&_td_a]:text-[#2e6d9e] [&_th]:w-[220px] [&_th]:max-w-[500px] [&_th]:pl-[10px] [&_th]:pb-[5px] [&_.column]:relative [&_.resizer]:bg-transparent [&_.resizer]:cursor-col-resize [&_.resizer]:absolute [&_.resizer]:top-0 [&_.resizer]:right-0 [&_.resizer]:h-full [&_.resizer]:w-1 [&_.resizer:hover]:bg-[rgb(99,102,241)] [&_.resizer::after]:content-['|'] [&_.resizer::after]:text-[15px] [&_.resizer::after]:text-[#0000003a] [&_.resizer::after]:font-light [&_.resizer::after]:absolute [&_.resizer::after]:flex [&_.resizer::after]:justify-center [&_.resizer::after]:items-center [&_.resizer::after]:right-0 [&_.resizer::after]:top-0 [&_.resizer::after]:bottom-0 [&_.resizer::after]:w-[10px] [&_.resizer::after]:h-full [&_td:first-child]:rounded-l-[10px] [&_tr:first-child]:rounded-l-[10px] [&_td:last-child]:rounded-r-[10px] [&_tr:last-child]:rounded-r-[10px]">
              <ListViewTable filteredFolders={filteredFolders} />
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};

export default FolderContent;
