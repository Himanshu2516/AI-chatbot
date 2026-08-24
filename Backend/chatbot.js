import Groq from "groq-sdk";
import { tavily } from "@tavily/core";
import NodeCache from "node-cache";

const tvly = tavily({
  apiKey: process.env.TAVILY_API_KEY,
});

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const cache = new NodeCache({
  stdTTL: 60 * 60 * 24,
});

export async function generate(userMessage, threadId) {
  const baseMessages = [
    {
      role: "system",
      content: `You are a smart personal assistant.

If you know the answer to a question, answer it directly in plain English.

If the answer requires real-time, local, latest, or unknown information, use the webSearch tool.

You have access to this tool:

webSearch(query: string): Search the internet for current or unknown information.

Decide when to use your own knowledge and when to use the tool.

Do not mention the tool unless necessary.

Current date and time: ${new Date().toUTCString()}`,
    },
  ];

  const messages = cache.get(threadId) ?? baseMessages;

  messages.push({
    role: "user",
    content: userMessage,
  });

  const MAX_RETRIES = 10;
  let count = 0;

  while (true) {
    if (count > MAX_RETRIES) {
      return "I could not find the result. Please try again.";
    }

    count++;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0,
      messages,
      tools: [
        {
          type: "function",
          function: {
            name: "webSearch",
            description:
              "Search the latest information and realtime data on the internet.",
            parameters: {
              type: "object",
              properties: {
                query: {
                  type: "string",
                  description:
                    "The search query to perform on the internet.",
                },
              },
              required: ["query"],
            },
          },
        },
      ],
      tool_choice: "auto",
    });

    const assistantMessage = completion.choices[0].message;

    messages.push(assistantMessage);

    const toolCalls = assistantMessage.tool_calls;

    // No tool required → final answer
    if (!toolCalls) {
      cache.set(threadId, messages);

      return assistantMessage.content;
    }

    // Tool required
    for (const tool of toolCalls) {
      const functionName = tool.function.name;
      const functionParams = tool.function.arguments;

      if (functionName === "webSearch") {
        const toolResult = await webSearch(
          JSON.parse(functionParams)
        );

        messages.push({
          tool_call_id: tool.id,
          role: "tool",
          name: functionName,
          content: toolResult,
        });
      }
    }
  }
}

async function webSearch({ query }) {
  console.log("Calling web search:", query);

  const response = await tvly.search(query);

  const finalResult = response.results
    .map((result) => result.content)
    .join("\n\n");

  return finalResult;
}