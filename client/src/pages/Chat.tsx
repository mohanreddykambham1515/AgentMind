import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ChatMessage, type ChatMessageProps } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { TaskCard, type TaskStatus } from "@/components/TaskCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Home, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Message, Task } from "@shared/schema";

export default function Chat() {
  const [, setLocation] = useLocation();
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
  });

  const { data: tasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
    refetchInterval: 2000,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      return apiRequest("/api/messages", {
        method: "POST",
        body: JSON.stringify({ role: "user", content }),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const executeTaskMutation = useMutation({
    mutationFn: async (taskId: string) => {
      return apiRequest(`/api/tasks/${taskId}/execute`, {
        method: "POST",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, tasks]);

  const handleSendMessage = (content: string) => {
    sendMessageMutation.mutate(content);
  };

  const handleExecuteTask = (taskId: string) => {
    executeTaskMutation.mutate(taskId);
  };

  const handleVoiceToggle = () => {
    if (!isListening) {
      setIsListening(true);
      
      if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = "en-US";

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          handleSendMessage(transcript);
        };

        recognition.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognition.start();
      } else {
        console.error("Speech recognition not supported");
        setIsListening(false);
      }
    }
  };

  const chatMessages: ChatMessageProps[] = messages.map((msg) => ({
    role: msg.role as "user" | "assistant",
    content: msg.content,
    timestamp: new Date(msg.timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }));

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
            {messagesLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
              </div>
            ) : chatMessages.length === 0 ? (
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
                {chatMessages.map((msg, i) => (
                  <ChatMessage key={i} {...msg} />
                ))}
                
                {tasks.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h3 className="text-sm font-semibold text-muted-foreground">
                      Active Tasks
                    </h3>
                    {tasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        title={task.title}
                        status={task.status as TaskStatus}
                        description={task.description || undefined}
                        onExecute={
                          task.status === "pending"
                            ? () => handleExecuteTask(task.id)
                            : undefined
                        }
                      />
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
        isProcessing={sendMessageMutation.isPending}
        disabled={sendMessageMutation.isPending}
      />
    </div>
  );
}
