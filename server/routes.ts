import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema, insertTaskSchema } from "@shared/schema";
import { analyzeCommand } from "./ai";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/messages", async (_req, res) => {
    try {
      const messages = await storage.getMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const validatedMessage = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(validatedMessage);
      
      if (validatedMessage.role === "user") {
        const aiResponse = await analyzeCommand(validatedMessage.content);
        
        const assistantMessage = await storage.createMessage({
          role: "assistant",
          content: aiResponse.response,
        });

        for (const taskIntent of aiResponse.tasks) {
          await storage.createTask({
            title: taskIntent.action === "open_url" ? `Open ${taskIntent.target}` : taskIntent.action,
            status: "pending",
            description: taskIntent.target || JSON.stringify(taskIntent.parameters),
          });
        }

        res.json({ message, assistantMessage });
      } else {
        res.json({ message });
      }
    } catch (error) {
      console.error("Error creating message:", error);
      res.status(400).json({ error: "Invalid message data" });
    }
  });

  app.get("/api/tasks", async (_req, res) => {
    try {
      const tasks = await storage.getTasks();
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  app.post("/api/tasks/:id/execute", async (req, res) => {
    try {
      const { id } = req.params;
      
      const task = await storage.updateTask(id, { status: "running" });
      
      if (!task) {
        res.status(404).json({ error: "Task not found" });
        return;
      }
      
      res.json(task);
      
      setTimeout(async () => {
        await storage.updateTask(id, { status: "completed" });
      }, 2000);
    } catch (error) {
      res.status(400).json({ error: "Failed to execute task" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = insertTaskSchema.partial().parse(req.body);
      const updatedTask = await storage.updateTask(id, updates);
      
      if (!updatedTask) {
        res.status(404).json({ error: "Task not found" });
        return;
      }
      
      res.json(updatedTask);
    } catch (error) {
      res.status(400).json({ error: "Invalid task data" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
