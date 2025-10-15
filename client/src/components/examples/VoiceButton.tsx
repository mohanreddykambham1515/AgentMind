import { useState } from "react";
import { VoiceButton } from "../VoiceButton";

export default function VoiceButtonExample() {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleToggle = () => {
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        setIsProcessing(true);
        setTimeout(() => setIsProcessing(false), 1500);
      }, 2000);
    }
  };

  return (
    <div className="p-6 flex items-center justify-center bg-background">
      <VoiceButton
        isListening={isListening}
        isProcessing={isProcessing}
        onToggle={handleToggle}
      />
    </div>
  );
}
