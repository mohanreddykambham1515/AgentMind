import { ChatMessage } from "../ChatMessage";

export default function ChatMessageExample() {
  return (
    <div className="p-6 space-y-4 bg-background">
      <ChatMessage
        role="user"
        content="Open YouTube and play some music"
        timestamp="2:34 PM"
      />
      <ChatMessage
        role="assistant"
        content="I'll help you open YouTube. Opening YouTube in a new tab now..."
        timestamp="2:34 PM"
      />
    </div>
  );
}
