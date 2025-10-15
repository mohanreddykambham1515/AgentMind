import { useState, useRef, useEffect } from "react";
import { ChatMessage, type ChatMessageProps } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { TaskCard, type TaskStatus } from "@/components/TaskCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Home, Sparkles } from "lucide-react";
import { useLocation } from "wouter";

interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  description?: string;
}

export default function Chat() {
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<ChatMessageProps[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, tasks]);

  const handleSendMessage = (content: string) => {
    const userMessage: ChatMessageProps = {
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsProcessing(true);

    setTimeout(() => {
      const taskId = Math.random().toString(36).substr(2, 9);
      
      if (content.toLowerCase().includes("youtube")) {
        setTasks((prev) => [
          ...prev,
          {
            id: taskId,
            title: "Open YouTube",
            status: "running",
            description: "Opening YouTube in a new browser tab...",
          },
        ]);

        setTimeout(() => {
          setTasks((prev) =>
            prev.map((t) =>
              t.id === taskId ? { ...t, status: "completed" as TaskStatus } : t
            )
          );

          const assistantMessage: ChatMessageProps = {
            role: "assistant",
            content: "I've opened YouTube for you. What would you like to do next?",
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          };
          setMessages((prev) => [...prev, assistantMessage]);
          setIsProcessing(false);
        }, 2000);
      } else {
        const assistantMessage: ChatMessageProps = {
          role: "assistant",
          content: `I understand you want to: "${content}". In the full version, I'll be able to execute this task using AI-powered understanding.`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setIsProcessing(false);
      }
    }, 1000);
  };

  const handleVoiceToggle = () => {
    if (!isListening) {
      setIsListening(true);
      
      setTimeout(() => {
        setIsListening(false);
        handleSendMessage("Open YouTube and play some music");
      }, 3000);
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <header className="border-b border-border bg-background px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            data-testid="button-home"
          >
            <Home className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h1 className="font-semibold" data-testid="text-app-title">
              AI Agent Assistant
            </h1>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <div className="flex-1 flex overflow-hidden">
        <ScrollArea className="flex-1">
          <div ref={scrollRef} className="max-w-4xl mx-auto px-4 py-6">
            {messages.length === 0 ? (
              <div className="text-center py-12">
                <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-semibold mb-2" data-testid="text-welcome">
                  Welcome to AI Agent Assistant
                </h2>
                <p className="text-muted-foreground mb-6">
                  Start by typing a command or using voice input
                </p>
                <div className="max-w-md mx-auto space-y-2 text-left">
                  <p className="text-sm font-medium">Try these examples:</p>
                  <div className="space-y-1">
                    <div className="text-sm font-mono bg-muted px-3 py-2 rounded">
                      "Open YouTube and play music"
                    </div>
                    <div className="text-sm font-mono bg-muted px-3 py-2 rounded">
                      "Search for restaurants nearby"
                    </div>
                    <div className="text-sm font-mono bg-muted px-3 py-2 rounded">
                      "Set a reminder for 3pm"
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg, i) => (
                  <ChatMessage key={i} {...msg} />
                ))}
                
                {tasks.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h3 className="text-sm font-semibold text-muted-foreground">
                      Active Tasks
                    </h3>
                    {tasks.map((task) => (
                      <TaskCard key={task.id} {...task} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </ScrollArea>
      </div>

      <ChatInput
        onSend={handleSendMessage}
        onVoiceToggle={handleVoiceToggle}
        isListening={isListening}
        isProcessing={isProcessing}
      />
    </div>
  );
}
