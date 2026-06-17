import React from "react";

const LoadingBubble = () => {
  return (
    <div className="bubble-wrapper assistant">
      <span className="bubble-sender">Agentic AI</span>
      <div className="loading-bubble">
        <div className="loading-dot"></div>
        <div className="loading-dot"></div>
        <div className="loading-dot"></div>
      </div>
    </div>
  );
};

export default LoadingBubble;
export type { LoadingBubble };