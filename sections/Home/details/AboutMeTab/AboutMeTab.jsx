import React, { useEffect, useState } from "react";
import { FaLock } from "react-icons/fa/index.js";
import { IoIosArrowDown } from "react-icons/io/index.js";
import Link from "next/link";
import { BiInfinite } from "react-icons/bi/index.js";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai/index.js";
import { fetchLikes, updateLikes } from "@/utils/firebase";
import { Provider } from "@lyket/react";
import { Image, Popup } from "semantic-ui-react";
import "semantic-ui-css/semantic.min.css";
import { trackPromise, usePromiseTracker } from "react-promise-tracker";
import { Fredoka } from "@/components/fonts";

let linkedInLink = "https://www.linkedin.com/in/sarah-al-dhaferi-980270277/";
let githubLink = "https://github.com/SarahSalem-hub";

function AboutMeTab({ setOverlape }) {
  const [heartClicked, setHeartClicked] = useState(0);
  const [fillHeart, setFillHeart] = useState(false);
  const { promiseInProgress } = usePromiseTracker();

  function interestingButton() {
    if (fillHeart) {
      localStorage.setItem("heartChecker", JSON.stringify(false));
      updateLikes(heartClicked, "-");
      trackPromise(LikesFetching());
    } else {
      localStorage.setItem("heartChecker", JSON.stringify(true));
      updateLikes(heartClicked, "+");
      trackPromise(LikesFetching());
    }
  }

  async function LikesFetching() {
    await fetchLikes().then((data) => setHeartClicked(data[0]?.count));
  }

  useEffect(() => {
    const getHeartChecker = JSON.parse(localStorage.getItem("heartChecker"));
    trackPromise(LikesFetching());
    setFillHeart(getHeartChecker);
  }, [heartClicked]);

  return (
    <Provider apiKey="pt_b7bab4420735512aad14ebb2e3af3d">
      <div className="py-[30px] px-[2px] w-[80%] z-0 border-[5px] border-[#3a4156] flex flex-col justify-center items-center rounded-tr-[25px] rounded-br-[25px] rounded-bl-[25px] bg-[#ef787d] opacity-100 max-[600px]:rounded-tr-none max-[600px]:rounded-b-[25px]">
        <div className="w-[95%] h-full bg-[#f1e6cd] border-[5px] border-[#3a4156] rounded-[25px] flex flex-col min-[1200px]:justify-center min-[1200px]:items-center min-[1200px]:gap-[20px]">
          <div>
            <div className="w-full h-[70px] rounded-t-[inherit] flex justify-between items-center px-[14px] min-[1200px]:justify-center min-[1200px]:gap-[388px]">
              <div
                className={`flex justify-center items-center gap-[10px] text-[20px] text-[#3a4156] ${Fredoka.className}`}
              >
                <FaLock />
                Sarah
                <IoIosArrowDown />
              </div>
              <div className="flex justify-center items-center [&_svg]:text-[#3a4156] [&_svg:hover]:bg-[#3a4156] [&_img]:w-[55px] [&_img]:h-[55px] max-[700px]:[&_img]:w-[40px] max-[700px]:[&_img]:h-[40px]">
                <Popup
                  content={
                    'Welcome! \nthis is my simple portfolio website, I hope you ❤️ it ! \n \nI truly would want to see your review by clicking the "interesting" button down there ↙️ '
                  }
                  key="0"
                  header="Hello there!"
                  trigger={
                    <Image
                      src="/assets/images/wired-lineal-1872-small-cute-monster (1).gif"
                      alt=""
                    />
                  }
                  position="bottom right"
                  style={{
                    whiteSpace: "pre-wrap",
                  }}
                />
              </div>
            </div>
            <div className="w-full h-[150px] flex justify-start gap-[30px] px-[20px] max-[500px]:flex-col max-[500px]:justify-center max-[500px]:items-center max-[500px]:h-full max-[500px]:gap-0 max-[500px]:mb-[18px]">
              <div className="w-[100px] min-w-[50px] flex justify-center items-center [&_img]:rounded-full [&_img]:border-2 [&_img]:border-[#8080803b] [&_img]:p-[3px] [&_img]:w-full max-[600px]:w-[80px]">
                <img src="/assets/images/intro-image.jpg" alt="" />
              </div>
              <div className="flex justify-around items-center gap-[60px] max-[1200px]:gap-[10px] max-[1200px]:text-[14px]">
                <div
                  className={`h-full w-full text-[calc(12px+0.3vw)] flex flex-col justify-end items-center text-[#3a4156] text-center [&>div]:flex [&>div]:flex-col [&>div]:justify-end [&>div]:items-center [&>div]:w-full [&>div]:max-w-[100px] [&>div]:min-w-[50px] [&>div]:h-[50px] [&>div:last-child]:justify-around [&>div:last-child]:items-center ${Fredoka.className}`}
                >
                  <div>
                    {!promiseInProgress ? (
                      heartClicked
                    ) : (
                      <span
                        role="status"
                        aria-label="Loading likes"
                        className="inline-block h-6 w-6 animate-spin rounded-full border-[3px] border-[#3a4156]/25 border-t-[#3a4156]"
                      />
                    )}
                  </div>
                  <div>
                    {fillHeart ? (
                      <AiFillHeart size={20} />
                    ) : (
                      <AiOutlineHeart size={20} />
                    )}
                  </div>
                </div>
                <div
                  className={`h-full w-full text-[calc(12px+0.3vw)] flex flex-col justify-end items-center text-[#3a4156] text-center [&>div]:flex [&>div]:flex-col [&>div]:justify-end [&>div]:items-center [&>div]:w-full [&>div]:max-w-[100px] [&>div]:min-w-[50px] [&>div]:h-[50px] [&>div:last-child]:justify-around [&>div:last-child]:items-center ${Fredoka.className}`}
                >
                  <div className="h-[40px] flex justify-center items-center pl-[10px] text-[25px]">
                    👼
                  </div>
                  <div>Experience</div>
                </div>
                <div
                  className={`h-full w-full text-[calc(12px+0.3vw)] flex flex-col justify-end items-center text-[#3a4156] text-center [&>div]:flex [&>div]:flex-col [&>div]:justify-end [&>div]:items-center [&>div]:w-full [&>div]:max-w-[100px] [&>div]:min-w-[50px] [&>div]:h-[50px] [&>div:last-child]:justify-around [&>div:last-child]:items-center ${Fredoka.className}`}
                >
                  <div className="h-[40px] flex justify-center items-center pl-[10px]">
                    <BiInfinite size={25} />
                  </div>
                  <div>Code Lines</div>
                </div>
              </div>
            </div>
            <div className="w-full flex flex-col justify-start px-[20px] gap-[7px] max-[600px]:pt-0 max-[600px]:px-[20px] max-[600px]:pb-[20px] max-[600px]:gap-0">
              <p
                className={`w-full text-[#3a4156] m-0 text-[calc(13px+0.3vw)] max-[500px]:text-center max-[500px]:m-[2px] ${Fredoka.className}`}
              >
                Bug 👾 fighter !{" "}
              </p>
              <p
                className={`w-full text-[#3a4156] m-0 text-[calc(13px+0.3vw)] max-[500px]:text-center max-[500px]:m-[2px] ${Fredoka.className}`}
              >
                Life 💪😎 survival!
              </p>
              <p
                className={`w-full text-[#3a4156] m-0 text-[calc(13px+0.3vw)] max-[500px]:text-center max-[500px]:m-[2px] ${Fredoka.className}`}
              >
                DM for Web Development 📥
              </p>
            </div>
            <div className="w-full h-[80px] flex justify-center gap-[9px] px-[20px] items-center">
              <button
                disabled={promiseInProgress}
                onClick={() => {
                  interestingButton();
                }}
                className={`w-[94%] h-[60%] border-2 border-[#3a4156] rounded-[10px] text-[calc(10px+0.5vw)] tracking-[2px] p-[7px] ${Fredoka.className} ${
                  fillHeart
                    ? "text-[#faebd7] bg-[#3a4156]"
                    : "text-[#3a4156] bg-transparent"
                }`}
              >
                Interesting! 🤩
              </button>
              <button
                onClick={() =>
                  setOverlape({ frontTab: 0, BehindTab: 0, contactTab: 1 })
                }
                className={`w-[94%] h-[60%] border-2 border-[#3a4156] rounded-[10px] text-[calc(10px+0.5vw)] tracking-[2px] p-[7px] text-[#3a4156] bg-transparent ${Fredoka.className}`}
              >
                Message
              </button>
            </div>
            <div className="w-full flex mb-[10px] pt-[10px] pr-[10px] pb-[10px] pl-[25px] gap-[20px]">
              <Link href={linkedInLink} target="_blank">
                <div className="w-[65px] flex justify-center items-center [&_img]:rounded-full [&_img]:border-2 [&_img]:border-[#8080803b] [&_img]:p-[3px] [&_img]:w-full max-[600px]:w-[50px] hover:animate-pulseCustom">
                  <img src="/assets/images/linkedin.svg" alt="linkdin" />
                </div>
              </Link>
              <Link href={githubLink} target="_blank">
                <div className="w-[65px] flex justify-center items-center [&_img]:rounded-full [&_img]:border-2 [&_img]:border-[#8080803b] [&_img]:p-[3px] [&_img]:w-full max-[600px]:w-[50px] hover:animate-pulseCustom">
                  <img src="/assets/images/github.svg" alt="github" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Provider>
  );
}

export default AboutMeTab;
