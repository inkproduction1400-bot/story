import { useEffect, useState } from "react";

export function useTypewriter(fullText: string, speedMs = 22, onDone?: () => void) {
  const [text, setText] = useState("");
  useEffect(() => {
    setText("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setText(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(id);
        onDone?.();
      }
    }, speedMs);
    return () => clearInterval(id);
  }, [fullText, speedMs, onDone]);
  return text;
}
