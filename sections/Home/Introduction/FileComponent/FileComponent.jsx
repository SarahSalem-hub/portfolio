import React from "react";
import Image from "next/image";

const PDF_URL = "/api/resume-pdf";

const FileComponent = ({ files, folderName, resumePreviewUrl }) => {
  const filesTypes = [
    { id: 0, name: "pdf", icon: "/assets/images/logotype.svg" },
    { id: 1, name: "medium", icon: "/assets/images/Medium-Logo-Black-RGB.svg" },
  ];

  const getTypeIcon = (file) =>
    filesTypes.find((type) => type.name === file.type)?.icon || filesTypes[0].icon;

  return (
    <>
      {files?.map((file) => {
        const resumeLabel = `${folderName || ""} ${file.name || ""} ${file.title || ""}`;
        let isGoogleSlides = false;
        try {
          const fileUrl = new URL(file.fileUrl);
          isGoogleSlides = fileUrl.hostname === "docs.google.com" &&
            fileUrl.pathname.startsWith("/presentation/");
        } catch { }
        const isResume = isGoogleSlides && /resume|cv/i.test(resumeLabel);

        return (
          <div
            key={file.id}
            className="group w-full h-fit flex flex-col justify-center items-center cursor-pointer"
            onClick={() => {
              if (isResume) window.open(PDF_URL, "_blank", "noopener,noreferrer");
              else if (file.fileUrl) window.open(file.fileUrl, "_blank", "noopener,noreferrer");
            }}
          >
            <div className="relative h-[90px] w-[99px] flex justify-center items-center group-hover:bg-[#e3b64c46] group-hover:outline group-hover:outline-1 group-hover:outline-[#a2a1a1] group-hover:rounded-[10px]">
              {isResume ? (
                <div className="relative h-[86px] w-[64px]" aria-label="Resume first page preview">
                  <div className="absolute inset-0 translate-x-[3px] translate-y-[2px] rotate-[3deg] rounded-[4px] border border-[#d0c8bd] bg-[#fffaf2]" />
                  <div className="absolute inset-0 translate-x-[1px] translate-y-[1px] rotate-[1deg] rounded-[4px] border border-[#c2c2c2] bg-white" />
                  <div className="group-hover:-translate-y-1 relative z-[1] h-full w-full overflow-hidden rounded-[4px] border border-[#a2a1a1] bg-white shadow-sm transition-transform duration-150">
                    {resumePreviewUrl ? (
                      <iframe
                        title="Resume first page preview"
                        src={`${resumePreviewUrl}#page=1&view=FitH&toolbar=0&navpanes=0`}
                        className="pointer-events-none absolute left-0 top-0 h-[716px] w-[540px] origin-top-left scale-[0.12]"
                      />
                    ) : (
                      <div className="absolute inset-0 animate-pulse bg-[#f7f5f1] p-2" aria-label="Loading resume preview">
                        <div className="mb-2 h-2 w-3/4 rounded bg-[#e5e0d8]" />
                        <div className="mb-1 h-1 w-full rounded bg-[#e5e0d8]" />
                        <div className="mb-1 h-1 w-5/6 rounded bg-[#e5e0d8]" />
                        <div className="mb-1 h-1 w-4/5 rounded bg-[#e5e0d8]" />
                        <div className="mb-1 h-1 w-full rounded bg-[#e5e0d8]" />
                        <div className="h-1 w-2/3 rounded bg-[#e5e0d8]" />
                      </div>
                    )}
                    <div className="absolute bottom-1 right-1 z-[2] flex h-[18px] w-[20px] items-center justify-center rounded-[3px] bg-white/95 p-[2px] shadow-sm">
                      <Image src={getTypeIcon(file)} alt="PDF" width={16} height={16} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-[70px] h-[90px] relative px-[1px] [&>img:nth-child(1)]:object-cover [&>img:nth-child(1)]:w-full [&>img:nth-child(1)]:h-full [&>img:nth-child(1)]:rounded-[3px] [&>img:nth-child(2)]:z-[3] [&>img:nth-child(2)]:w-[18px] [&>img:nth-child(2)]:h-[18px] [&>img:nth-child(2)]:right-[0.6px] [&>img:nth-child(2)]:-top-[0.3px] [&>img:nth-child(2)]:absolute [&>img:nth-child(2)]:[filter:drop-shadow(-0.4px_1px_1px_#878787)] [&>img:nth-child(2)]:rotate-[1deg] [&>img:nth-child(3)]:z-[2] [&>img:nth-child(3)]:[clip-path:polygon(0_0,74%_0,101%_20%,100%_20%,100%_100%,0_100%)] [&>img:nth-child(3)]:rounded-[3px] [&>img:nth-child(3)]:object-top [&>img:nth-child(3)]:border-[0.2px] [&>img:nth-child(3)]:border-[#7f7f7f82]">
                  <Image src="/assets/images/document back side.svg" alt="" width={100} height={100} />
                  <Image src="/assets/images/document front side.svg" alt="" width={100} height={100} />
                  <Image id="iconImg" src={file.fileIcon} alt="file icon" fill />
                  <div className="w-[80%] h-[20px] absolute bottom-[2px] right-[3.5px] z-[4] [&>img:nth-child(1)]:object-contain [&>img:nth-child(1)]:object-right-bottom">
                    <Image src={getTypeIcon(file)} alt="file type" width={100} height={100} />
                  </div>
                </div>
              )}
            </div>
            <div className="p-[5px] w-[inherit] text-black text-[14px] text-center whitespace-nowrap overflow-hidden text-ellipsis group-hover:whitespace-pre-wrap group-hover:h-max group-hover:w-[90px]">
              {file.name}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default FileComponent;
