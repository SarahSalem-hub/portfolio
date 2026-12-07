import React, { useEffect, useRef, useState } from "react";

const SingleMsgComp = ({ type, msg, first }) => {
  const [show, setShow] = useState(false);

  const SarahColor = "#90324f";
  const YouColor = "#5b8090";
  const sarah = "Sarah: ";
  const you = "You: ";

  const messagesEndRef = useRef(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  useEffect(() => {
    scrollToBottom();
    const timeout = setTimeout(
      () => {
        setShow(true);
      },
      first ? 1 : 600
    );
    return () => {
      clearTimeout(timeout);
    };
  }, [show, type, msg, first]);

  return (
    <div>
      {show === true ? (
        <div className="flex my-[4px]">
          <div
            style={{ color: type === "sarah" ? SarahColor : YouColor }}
            className="text-[inherit] mr-[10px] animate-fadeIn"
          >
            {type === "sarah" ? sarah : you}{" "}
          </div>
          <div className="text-[#3f3e3e] text-[inherit] whitespace-pre-line leading-normal animate-fadeIn">
            {Object.values(msg)}
          </div>
        </div>
      ) : null}
      <div ref={messagesEndRef}></div>
    </div>
  );
};

export default SingleMsgComp;
