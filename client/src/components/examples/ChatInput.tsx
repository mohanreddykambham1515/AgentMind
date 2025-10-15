import { useState } from "react";
import { ChatInput } from "../ChatInput";

export default function ChatInputExample() {
  const [isListening, setIsListening] = useState(false);

  return (
    <div className="bg-background">
      <ChatInput
        onSend={(msg) => console.log("Sent:", msg)}
        onVoiceToggle={() => setIsListening(!isListening)}
        isListening={isListening}
        isProcessing={false}
      />
    </div>
  );
}
