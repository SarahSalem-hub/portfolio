import React from "react";
import Image from "next/image";

const FileComponent = ({ files }) => {
  const filesTypes = [
    {
      id: 0,
      name: "pdf",
      icon: "/assets/images/logotype.svg",
    },
    {
      id: 1,
      name: "medium",
      icon: "/assets/images/Medium-Logo-Black-RGB.svg",
    },
  ];

  const getTypeIcon = (file) => {
    const firebaseType = filesTypes.find((type) => {
      return type.name === file.type;
    });
    return firebaseType.icon;
  };

  return (
    <>
      {files
        ? files.map((file) => {
            return (
              <div
                key={file.id}
                className="group w-full h-fit flex flex-col justify-center items-center cursor-pointer"
                onClick={() => console.log("content", file)}
              >
                <div className="relative h-[90px] w-[99px] flex justify-center items-center group-hover:bg-[#e3b64c46] group-hover:outline group-hover:outline-1 group-hover:outline-[#a2a1a1] group-hover:rounded-[10px]">
                  <a
                    href={file.fileUrl ? file.fileUrl : null}
                    target="_blank"
                    onClick={() => console.log("file url", file.url)}
                  >
                    <div className="w-[70px] h-[90px] relative px-[1px] [&>img:nth-child(1)]:object-cover [&>img:nth-child(1)]:w-full [&>img:nth-child(1)]:h-full [&>img:nth-child(1)]:rounded-[3px] [&>img:nth-child(2)]:z-[3] [&>img:nth-child(2)]:w-[18px] [&>img:nth-child(2)]:h-[18px] [&>img:nth-child(2)]:right-[0.6px] [&>img:nth-child(2)]:-top-[0.3px] [&>img:nth-child(2)]:absolute [&>img:nth-child(2)]:[filter:drop-shadow(-0.4px_1px_1px_#878787)] [&>img:nth-child(2)]:rotate-[1deg] [&>img:nth-child(3)]:z-[2] [&>img:nth-child(3)]:[clip-path:polygon(0_0,74%_0,101%_20%,100%_20%,100%_100%,0_100%)] [&>img:nth-child(3)]:rounded-[3px] [&>img:nth-child(3)]:object-top [&>img:nth-child(3)]:border-[0.2px] [&>img:nth-child(3)]:border-[#7f7f7f82]">
                      <Image
                        src={"/assets/images/document back side.svg"}
                        alt=""
                        width={100}
                        height={100}
                      />
                      <Image
                        src={"/assets/images/document front side.svg"}
                        alt=""
                        width={100}
                        height={100}
                      />

                      <Image
                        id="iconImg"
                        src={file.fileIcon}
                        alt="file icon"
                        fill
                      />
                      <div className="w-[80%] h-[20px] absolute bottom-[2px] right-[3.5px] z-[4] [&>img:nth-child(1)]:object-contain [&>img:nth-child(1)]:object-right-bottom">
                        <Image
                          src={getTypeIcon(file)}
                          alt="file type"
                          width={100}
                          height={100}
                        />
                      </div>
                    </div>
                  </a>
                </div>
                <div className="p-[5px] w-inherit text-black text-[14px] text-center whitespace-nowrap overflow-hidden text-ellipsis group-hover:whitespace-pre-wrap group-hover:h-max group-hover:w-[90px]">
                  {file.name}
                </div>
              </div>
            );
          })
        : null}
    </>
  );
};

export default FileComponent;
