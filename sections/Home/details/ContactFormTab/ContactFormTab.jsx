import React, { useState } from "react";
import { Fredoka } from "@/components/fonts";
import ChatBoxComp from "./ChatBoxComp";
import emailjs from "emailjs-com";
import Swal from "sweetalert2";

const ContactFormTab = () => {
  const placeHolderArray = [
    { name: "your name ..." },
    { email: "Email..." },
    { msg: " message is ..." },
  ];

  const [placeHolder, setPlaceHolder] = useState(placeHolderArray[0]);
  const [UserMsgInfo, setUserMsgInfo] = useState({
    name: "",
    email: "",
    msg: "",
  });
  const [turn, setTurn] = useState(0);
  const [readOnly, setReadOnly] = useState(false);

  function placeHolderTurner(e) {
    if (e.key == "Enter") {
      e.preventDefault();

      if (turn < placeHolderArray.length) {
        let pHkey = Object.keys(placeHolder);
        if (turn === 2) {
          setPlaceHolder({ submit: 'Click "Submit" to send your Message 🤩' });
          setReadOnly(true);
        } else {
          setPlaceHolder(placeHolderArray.at(turn + 1));
        }

        setUserMsgInfo({ ...UserMsgInfo, [pHkey]: e.target.value });
      } else {
        setPlaceHolder({ submit: 'Click "Submit" to send your Message ! ' });
      }
      e.target.value = "";
      setTurn((turn) => turn + 1);
    }
  }

  function submitToEmail() {
    emailjs
      .send(
        "service_1if3dsl",
        "template_nt4scre",
        UserMsgInfo,
        "s2K_75rh1o1Aok7zT"
      )
      .then(
        (result) => {
          Swal.fire({
            width: 340,
            background: " url(/assets/images/Interested.gif)",
            imageAlt: "Custom image",
            color: "black",
            html: `
              <div class="customSweetAlert">
              <div class="sweeAlertHeading">oh yaa!</div>
              <div>Thank you for your beautiful message, for sure I\'ll read it and reply to you!</div>
              </div>
            `,
            willClose: () => {
              setUserMsgInfo({
                name: "",
                email: "",
                msg: "",
              });
              setReadOnly(false);
              setTurn(0);
              setPlaceHolder(placeHolderArray[0]);
            },
          });
        },
        (error) => {
          Swal.fire({
            width: 340,
            background: "url(/assets/images/waiting.gif)",
            imageAlt: "Custom image",
            color: "black",
            html: `
              <div class="customSweetAlert">
              <div class="sweeAlertHeading">oh noo!</div>
              <div>Don't worry!\n that may happened because of interent issue,try again and definitely it will work this time</div>
              </div>
            `,
          });
        }
      );
  }

  return (
    <div
      className={`py-[25px] px-0 z-0 w-[80%] border-[5px] border-[#3a4156] flex flex-col justify-start items-center rounded-tr-[25px] rounded-br-[25px] rounded-bl-[25px] bg-[#faebd7] max-[600px]:rounded-tr-none max-[600px]:rounded-b-[25px] ${Fredoka.className}`}
    >
      <div className="w-[95%] p-[20px] h-full bg-[#81698f8f] border-[4px] border-[#3a4156] rounded-[25px] flex flex-col justify-center gap-[20px]">
        <ChatBoxComp UserMsgInfo={UserMsgInfo} />

        <div className="p-[10px] w-full h-[200px] flex justify-between gap-[20px] max-[1200px]:relative">
          <div className="flex-1 h-[95%] w-full max-w-[150px] gap-[20px] z-[1] max-[600px]:absolute max-[600px]:w-[10%] max-[600px]:left-[20px] max-[600px]:top-[20px] max-[600px]:rounded-full">
            <img
              src="/assets/images/maro-sender.jpeg"
              alt="Receiver picture"
              className="rounded-full object-contain"
            />
          </div>

          <div className="flex-[4] h-[95%] w-[85%] relative">
            <textarea
              onKeyDown={(e) => placeHolderTurner(e)}
              placeholder={Object.values(placeHolder)}
              readOnly={readOnly}
              onFocus={(e) => e.target.blur}
              style={{ "--font-fredoka": Fredoka.style.fontFamily }}
              className={`flex-[4] h-[95%] w-full p-[20px] pt-[10px] pl-[10px] bg-[#f6a1ada3] border-[5px] border-[#3a4156] rounded-[25px] [box-shadow:13px_10px_0_#252830] resize-none placeholder:text-[#2c353f] placeholder:font-fredoka max-[600px]:indent-[14%] focus:outline-none ${
                placeHolder.name ? "contact-name-placeholder" : ""
              }`}
            />
            {readOnly ? (
              <button
                onClick={submitToEmail}
                className="[box-shadow:1px_4px_12px_-2px_rgb(78,44,53)] absolute bottom-[20px] text-[#f0b5c2] right-[10px] bg-[#555c72f2] flex-1 w-[90px] h-[38px] rounded-[16px]"
              >
                Submit
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactFormTab;
