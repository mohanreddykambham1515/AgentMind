import { useState } from "react";
import { Send } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { VoiceButton } from "./VoiceButton";

export interface ChatInputProps {
  onSend: (message: string) => void;
  onVoiceToggle: () => void;
  isListening: boolean;
  isProcessing: boolean;
  disabled?: boolean;
}

export function ChatInput({
  onSend,
  onVoiceToggle,
  isListening,
  isProcessing,
  disabled,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (message.trim() && !disabled) {
      onSend(message.trim());
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="border-t border-border bg-background p-4">
      <div className="max-w-4xl mx-auto flex gap-2 items-end">
        <div className="flex-1 relative">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or click the mic to speak..."
            className="resize-none min-h-[60px] pr-12"
            disabled={disabled || isListening}
            data-testid="input-chat-message"
          />
          <div className="absolute right-2 bottom-2">
            <VoiceButton
              isListening={isListening}
              isProcessing={isProcessing}
              onToggle={onVoiceToggle}
            />
          </div>
        </div>
        <Button
          onClick={handleSubmit}
          disabled={!message.trim() || disabled}
          size="icon"
          className="h-[60px] w-[60px]"
          data-testid="button-send-message"
        >
          <Send className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
