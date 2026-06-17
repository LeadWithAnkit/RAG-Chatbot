import React from "react";
import { Message } from "ai";

interface BubbleProps {
  message: Message;
}

const Bubble = ({ message }: BubbleProps) => {
  const { content = "", role = "assistant" } = message || {};
  const isUser = role === "user";
  
  return (
    <div className={`bubble-wrapper ${isUser ? "user" : "assistant"}`}>
      <span className="bubble-sender">
        {isUser ? "You" : "Agentic AI"}
      </span>
      <div className="chat-bubble">
        <div className="whitespace-pre-wrap font-sans text-sm">
          {content}
        </div>
      </div>
    </div>
  );
};

export default Bubble;