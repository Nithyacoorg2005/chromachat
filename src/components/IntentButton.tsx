import { useState } from 'react';

interface IntentButtonProps {
  text: string;
  onSpeak: () => void;
  index: number;
}

export default function IntentButton({ text, onSpeak, index }: IntentButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleClick = () => {
    setIsPressed(true);
    setIsSpeaking(true);
    onSpeak();

    setTimeout(() => setIsPressed(false), 150);
    setTimeout(() => setIsSpeaking(false), 1500);
  };

  return (
    <button
      onClick={handleClick}
      className={`intent-button ${isPressed ? 'pressed' : ''} ${isSpeaking ? 'speaking' : ''}`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <span className="intent-button-text">{text}</span>
    </button>
  );
}
