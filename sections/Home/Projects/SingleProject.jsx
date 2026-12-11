import React, { useEffect, useState } from "react";
import { FaCode, FaHotjar } from "react-icons/fa/index.js";
import { FiMinus } from "react-icons/fi/index.js";
import { IoClose } from "react-icons/io5/index.js";
import Link from "next/link";
import { AiFillGithub } from "react-icons/ai/index.js";
import { TbLink, TbLinkOff } from "react-icons/tb/index.js";
import { Fredoka } from "@/components/fonts";


const normalizeProjectLink = (link) => {
  if (!link) return "";
  return /^https?:\/\//i.test(link) ? link : `https://${link}`;
};

const getProjectHost = (link) => {
  const normalizedLink = normalizeProjectLink(link);
  if (!normalizedLink) return "";

  try {
    return new URL(normalizedLink).hostname.replace(/^www\./, "");
  } catch (error) {
    return normalizedLink.replace(/^https?:\/\//i, "");
  }
};

function SingleProjectComp({
  id,
  name,
  image,
  description,
  github,
  link,
  priority,
}) {
  const [previewSrc, setPreviewSrc] = useState(image || "");

  useEffect(() => {
    setPreviewSrc(image || "");
  }, [image]);

  return (
    <div
      key={name ? name : "0"}
      className="flex flex-col border-[5px] border-primaryGrey rounded-[20px] bg-[#ffe4c4] relative transition-transform duration-[250ms] w-[80%] hover:[box-shadow:16px_16px_0_#252830] hover:-translate-x-[10px] hover:-translate-y-[10px] [&_a]:h-full"
    >
      <div className="bg-[#ffc68f] w-full h-[70px] rounded-t-[18px] border-b-[inherit] flex justify-between items-center max-[1024px]:[&_svg]:w-[25px]">
        <div className="flex items-center relative left-[20px]">
          <FaCode className="Icon" size={40} />
          {name ? (
            <div className="flex justify-around">
              <div
                className={`text-[calc(13px+0.5vw)] text-[#383f54] ml-[10px] flex items-center leading-normal ${Fredoka.className}`}
              >
                {name}
              </div>
              <div className="h-[40px] flex justify-center items-center pl-[10px]">
                {priority === "0" ? (
                  <FaHotjar size={25} color="cb9940" />
                ) : null}
              </div>
            </div>
          ) : (
            <div className="h-5 w-[150px] animate-pulse rounded bg-[#383f54]/20" />
          )}
        </div>
        <div className="flex flex-row">
          <FiMinus className="Icon" size={40} />
          <IoClose className="Icon" size={40} />
        </div>
      </div>

      <div className="w-full h-full flex flex-col justify-between">
        <div className="flex flex-col h-full">
          <div className="w-full min-h-[271px] p-[20px] flex items-center justify-center">
            {previewSrc ? (
              <img
                src={previewSrc}
                alt={`${name || "Project"} preview`}
                className="w-full h-[231px] rounded-[15px] [box-shadow:5px_15px_15px_#656363] object-cover object-top block"
                onError={() => {
                  if (previewSrc !== image && image) {
                    setPreviewSrc(image);
                    return;
                  }

                  setPreviewSrc("");
                }}
              />
            ) : (
              <div className="flex w-full flex-col gap-3">
                <div className="h-[231px] w-full animate-pulse rounded-[15px] bg-[#383f54]/15" />
                <div className="h-4 w-full animate-pulse rounded bg-[#383f54]/15" />
                <div className="h-4 w-3/5 animate-pulse rounded bg-[#383f54]/15" />
              </div>
            )}
          </div>
          <div className="pt-[30px] px-[5%] pb-0">
            <p
              className={`text-[18px] text-[#383f54] ml-[10px] leading-[1.5rem] h-[calc(1.5rem*3)] overflow-hidden relative after:content-[''] after:absolute after:bottom-0 after:right-0 after:h-[1.5rem] after:w-full after:bg-[linear-gradient(109deg,transparent,#ffe4c4d4,#ffe4c4)] ${Fredoka.className}`}
            >
              {description ? (
                `${description.substring(0, 140)}`
              ) : (
                <span className="block h-4 w-3/5 animate-pulse rounded bg-[#383f54]/15" />
              )}
            </p>
          </div>
        </div>
        <div className="flex justify-center h-[70px] w-full [&_a]:h-auto [&>div:first-of-type]:h-full [&>div:first-of-type]:flex [&>div:first-of-type]:flex-row [&>div:first-of-type]:justify-center [&>div:first-of-type]:items-center">
          <div>
            <Link href={link ? link : "#"} target="_blank">
              {link ? (
                <TbLink className="Icon" size={20} />
              ) : (
                <TbLinkOff className="Icon" size={20} />
              )}
            </Link>
            <Link href={github ? github : "#"} target="_blank">
              {github ? <AiFillGithub className="Icon" size={25} /> : null}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleProjectComp;
