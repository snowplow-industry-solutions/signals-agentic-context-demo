"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import {
  ArrowUp,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { getDomainSessionId } from "@/lib/snowplow";
import {
  Conversation,
  ConversationContent,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import { Suggestion } from "@/components/ai-elements/suggestion";

const SUGGESTIONS = [
  "What can you help me with?",
  "What should I buy?",
  "Compare your headphones and speakers",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");

  const { messages, sendMessage, status, stop, setMessages } = useChat({
    // Pass the Snowplow session ID as body on every request.
    // We use a function so it reads the current session ID at send time.
    transport: new DefaultChatTransport({
      api: "/api/chat",
      // Read fresh from the tracker cookie and localStorage at send time.
      body: () => ({
        pageContext: {
          snowplowDomainSessionId: getDomainSessionId(),
        },
      }),
    }),
  });

  const busy = status === "submitted" || status === "streaming";

  function send(text: string) {
    if (!text.trim() || busy) return;
    sendMessage({ text });
    setInput("");
  }

  function resetConversation() {
    if (busy) stop();
    setMessages([]);
    setInput("");
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[560px] w-[400px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-brand px-4 py-3 text-brand-foreground">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-white/15">
                <Sparkles className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">
                  Signal Shop Assistant
                </p>
                <p className="text-xs text-brand-foreground/80">
                  Personalized by Snowplow Signals
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  onClick={resetConversation}
                  className="rounded-md p-1 text-brand-foreground/80 transition-colors hover:bg-white/15 hover:text-brand-foreground"
                  aria-label="Reset conversation"
                  title="Reset conversation"
                >
                  <RotateCcw className="size-4" />
                </button>
              )}
              <button
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-brand-foreground/80 transition-colors hover:bg-white/15 hover:text-brand-foreground"
                aria-label="Close chat"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* Conversation */}
          <Conversation className="flex-1 overflow-hidden bg-background">
            <ConversationContent className="gap-4 p-4">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-5 px-2 text-center">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-muted text-brand">
                    <Sparkles className="size-6" />
                  </span>
                  <p className="text-sm text-muted-foreground">
                    Ask me anything about Signal Shop. Browse around first — I
                    pick up on what you&apos;ve been looking at.
                  </p>
                  <div className="flex w-full flex-col gap-2">
                    {SUGGESTIONS.map((s) => (
                      <Suggestion
                        key={s}
                        suggestion={s}
                        onClick={send}
                        className="w-full justify-start rounded-lg"
                      />
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((message) => (
                  <Message key={message.id} from={message.role}>
                    <MessageContent>
                      <MessageResponse>
                        {message.parts
                          .filter((part) => part.type === "text")
                          .map((part) => part.text)
                          .join("")}
                      </MessageResponse>
                    </MessageContent>
                  </Message>
                ))
              )}
              {status === "submitted" && (
                <p className="px-1 text-xs text-muted-foreground">Thinking…</p>
              )}
            </ConversationContent>
          </Conversation>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 border-t p-3"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="Ask about our products…"
              className="max-h-32 min-h-10 flex-1 resize-none rounded-lg border bg-background px-3 py-2 text-sm outline-none [field-sizing:content] placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-brand"
            />
            <button
              type={busy ? "button" : "submit"}
              onClick={busy ? () => stop() : undefined}
              disabled={!busy && !input.trim()}
              className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
              aria-label={busy ? "Stop" : "Send"}
            >
              {busy ? (
                <Square className="size-4 fill-current" />
              ) : (
                <ArrowUp className="size-4" />
              )}
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="flex size-14 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lg transition-transform hover:scale-105"
          aria-label="Open chat"
        >
          <MessageCircle className="size-6" />
        </button>
      )}
    </div>
  );
}
