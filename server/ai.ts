import OpenAI from "openai";

let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI | null {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }
  
  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  
  return openai;
}

export interface TaskIntent {
  action: string;
  target?: string;
  parameters?: Record<string, string>;
}

export async function analyzeCommand(userMessage: string): Promise<{
  response: string;
  tasks: TaskIntent[];
}> {
  const client = getOpenAIClient();
  
  if (!client) {
    return {
      response: "AI service is not configured. Please add your OpenAI API key to use AI-powered features.",
      tasks: [],
    };
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are an AI assistant that helps execute browser-based tasks. When a user gives you a command:
1. Understand their intent
2. Break it down into executable tasks
3. Provide a friendly response

For tasks like "open YouTube", "play music", "search for X", respond with the tasks in JSON format.

Respond with JSON in this exact format:
{
  "response": "Your friendly response to the user",
  "tasks": [
    {
      "action": "open_url",
      "target": "https://youtube.com",
      "parameters": {}
    }
  ]
}

Available actions: open_url, search, set_reminder, analyze_data
For open_url, provide the full URL in target.`,
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(completion.choices[0].message.content || "{}");
    return {
      response: result.response || "I understand your request.",
      tasks: result.tasks || [],
    };
  } catch (error) {
    console.error("OpenAI API error:", error);
    return {
      response: "I'm having trouble processing your request right now. Please try again.",
      tasks: [],
    };
  }
}
