"use client";

import { useChat } from "@ai-sdk/react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, Send } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export function AiAssistant() {
  const { messages, sendMessage, status, error } = useChat();
  const [input, setInput] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const isLoading = status === "submitted" || status === "streaming";

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  }

  return (
    <Section id="assistant" padding="lg" className="bg-neutral-50 dark:bg-neutral-950/50">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <Badge variant="accent" size="md">
            AI Assistant
          </Badge>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            Talk to your workspace
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            NEXUS Assistant understands context, remembers history, and takes
            action across your entire tool stack.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl overflow-hidden rounded-2xl border border-neutral-200/40 bg-white shadow-[0_8px_30px_-4px_rgba(0,0,0,0.04)] dark:border-neutral-800/40 dark:bg-neutral-900">
          <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-3.5 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-success" />
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                NEXUS Assistant
              </span>
            </div>
            {error && (
              <span className="text-[10px] text-red-400">
                Connection error — check API key
              </span>
            )}
          </div>

          <div className="h-[360px] space-y-4 overflow-y-auto p-5">
            {messages.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <Sparkles className="h-8 w-8 text-neutral-300 dark:text-neutral-600" />
                <p className="mt-3 text-sm text-neutral-400 dark:text-neutral-500">
                  Ask me anything — analyze data, generate code, or brainstorm ideas.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {[
                    "Analyze Q2 sales trends",
                    "Write a Python script",
                    "Explain async/await",
                    "Brainstorm marketing ideas",
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => {
                        sendMessage({ text: suggestion });
                      }}
                      className="rounded-full border border-neutral-200 px-3 py-1.5 text-[11px] text-neutral-500 transition-colors hover:border-neutral-300 hover:text-neutral-700 dark:border-neutral-700 dark:text-neutral-400 dark:hover:border-neutral-600 dark:hover:text-neutral-200"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                      : "bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                  }`}
                >
                  {msg.parts.map((part, i) =>
                    part.type === "text" ? (
                      <span key={i}>{part.text}</span>
                    ) : null
                  )}
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl bg-neutral-100 px-4 py-3 dark:bg-neutral-800">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:0.3s]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={onSubmit}
            className="border-t border-neutral-100 p-4 dark:border-neutral-800"
          >
            <div className="flex items-center gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask NEXUS to analyze, generate, or automate..."
                className="flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-neutral-600"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-neutral-900 px-4 text-xs font-medium text-white transition-all hover:bg-neutral-800 active:scale-[0.98] disabled:opacity-50 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
              >
                {isLoading ? (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white dark:border-neutral-400 dark:border-t-neutral-900" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                Send
              </button>
            </div>
          </form>
        </div>
      </Container>
    </Section>
  );
}
