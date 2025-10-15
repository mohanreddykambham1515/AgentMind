import { Mic, MicOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface VoiceButtonProps {
  isListening: boolean;
  isProcessing: boolean;
  onToggle: () => void;
  className?: string;
}

export function VoiceButton({
  isListening,
  isProcessing,
  onToggle,
  className,
}: VoiceButtonProps) {
  return (
    <Button
      size="icon"
      variant={isListening ? "default" : "outline"}
      onClick={onToggle}
      disabled={isProcessing}
      className={cn(
        "relative transition-all",
        isListening && "animate-pulse",
        className
      )}
      data-testid="button-voice-toggle"
    >
      {isProcessing ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : isListening ? (
        <Mic className="h-5 w-5" />
      ) : (
        <MicOff className="h-5 w-5" />
      )}
      
      {isListening && (
        <span className="absolute inset-0 rounded-md bg-primary animate-ping opacity-25" />
      )}
    </Button>
  );
}
