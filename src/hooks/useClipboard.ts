import { useState } from "react";

export const useClipboard = ({ onCopy }: { onCopy?: () => void } = {}) => {
  const [isCopied, setIsCopied] = useState(false);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    onCopy?.();
  };

  return { isCopied, copy };
};
