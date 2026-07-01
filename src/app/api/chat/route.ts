import { openai } from "@ai-sdk/openai";
import { streamText, toUIMessageStream, createUIMessageStreamResponse } from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: `You are NEXUS AI, a next-generation AI assistant built for a portfolio showcase.
You are helpful, concise, and professional. Keep responses under 200 words unless asked for detail.`,
    messages,
  });

  const uiStream = toUIMessageStream({ stream: result.stream });
  return createUIMessageStreamResponse({ stream: uiStream });
}
