import React from "react";
import SingleMsgComp from "./SingleMsgComp";

function ChatBoxComp({ UserMsgInfo }) {
  return (
    <div className="p-[10px] w-full flex justify-between gap-[20px] max-[1200px]:relative max-[1200px]:text-[10px]">
      <div className="flex-[4] h-[95%] w-[85%] p-[20px] bg-[#f6d0a1] flex flex-col border-[4px] border-[#3a4156] rounded-[25px] gap-[5px] [box-shadow:13px_10px_0_#252830] pb-[30px] text-[20px] max-[900px]:h-[250px] max-[900px]:overflow-y-scroll max-[900px]:text-[13px]">
        <SingleMsgComp
          type="sarah"
          msg={`Hi !  \n and Welcome to my website, what's your name?`}
          first="true"
        />
        <SingleMsgComp type="you" msg={UserMsgInfo.name} />

        {Object.values(UserMsgInfo.name).length > 0 ? (
          <>
            <SingleMsgComp
              type="sarah"
              msg={`Nice to meet you, ${UserMsgInfo.name} ! \n what's your Email, please?`}
            />
            <SingleMsgComp type="you" msg={UserMsgInfo.email} />
          </>
        ) : null}
        {Object.values(UserMsgInfo.email).length > 0 ? (
          <>
            <SingleMsgComp
              type="sarah"
              msg="Brilliant! now what's your Message?"
            />
            <SingleMsgComp type="you" msg={UserMsgInfo.msg} />
          </>
        ) : null}
      </div>
      <div className="flex-1 h-[95%] w-full max-w-[150px] gap-[20px] z-[1] max-[600px]:absolute max-[600px]:w-[10%] max-[600px]:right-[20px] max-[600px]:top-[20px] max-[600px]:rounded-full">
        <img
          src="/assets/images/maro-me.jpg"
          alt="Receiver picture"
          className="rounded-full object-contain"
        />
      </div>
    </div>
  );
}

export default ChatBoxComp;
