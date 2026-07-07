import { useEffect, useState } from "react";

/**
 * Renders text with a character-by-character "AI is typing" effect.
 * Resets and retypes whenever `text` changes.
 */
const TypingText = ({ text = "", speed = 18, className = "" }) => {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
    if (!text) return;

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  const isTyping = displayed.length < text.length;

  return (
    <p className={`${className} ${isTyping ? "typing-cursor" : ""}`}>{displayed}</p>
  );
};

export default TypingText;
