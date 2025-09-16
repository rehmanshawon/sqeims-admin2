import React, { useState } from "react";

interface CopyJsonButtonProps {
  reqResPayload?: string | object;
}

const CopyJsonButton: React.FC<CopyJsonButtonProps> = ({ reqResPayload }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyToClipboard = () => {
    if (reqResPayload) {
      const textToCopy =
        typeof reqResPayload === "string"
          ? reqResPayload
          : JSON.stringify(reqResPayload, null, 2);
      navigator.clipboard.writeText(textToCopy).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      });
    }
  };

  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    event.stopPropagation();
    handleCopyToClipboard();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.stopPropagation();
      handleCopyToClipboard();
    }
  };

  return (
    <button
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={{
        position: "absolute",
        top: 0,
        right: "20px",
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        cursor: "pointer",
        background: "none",
        border: "none",
        padding: 0,
      }}
      aria-label="Copy JSON"
    >
      <img
        src={copied ? "/icons/copied-logo.svg" : "/icons/copycode-logo.svg"}
        alt={copied ? "Copied" : "Copy code"}
      />
    </button>
  );
};

export default CopyJsonButton;
