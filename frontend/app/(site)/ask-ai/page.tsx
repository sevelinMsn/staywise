"use client";

import { FormEvent, Fragment, ReactNode, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { askAi } from "@/lib/api";
import { formatRwf } from "@/lib/money";

type Suggestion = {
  id: string;
  name: string;
  location: string;
  pricePerNightRWF: number;
  link: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
  suggestions?: Suggestion[];
};

const quickPrompts = [
  {
    label: "Kigali under 100,000 RWF",
    prompt: "Hotels in Kigali under 100000 RWF",
  },
  {
    label: "Guest houses with WiFi",
    prompt: "Guest houses with WiFi in Rwanda",
  },
  {
    label: "Best stays in Musanze",
    prompt: "Recommend hotels or guest houses in Musanze",
  },
];

function renderReplyText(text: string) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((\/accommodations\/[a-f0-9-]{36})\)|(\/accommodations\/[a-f0-9-]{36})/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(<Fragment key={`t-${key++}`}>{text.slice(lastIndex, match.index)}</Fragment>);
    }

    if (match[1] && match[2]) {
      parts.push(
        <Link
          key={`l-${key++}`}
          href={match[2]}
          className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
        >
          {match[1]}
        </Link>
      );
    } else if (match[3]) {
      parts.push(
        <Link
          key={`l-${key++}`}
          href={match[3]}
          className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
        >
          Open listing
        </Link>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(<Fragment key={`t-${key++}`}>{text.slice(lastIndex)}</Fragment>);
  }

  return parts.length ? parts : text;
}

export default function AskAiPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function sendMessage(rawMessage: string) {
    const message = rawMessage.trim();
    if (!message || loading) {
      return;
    }

    setInput("");
    setError("");
    setMessages((current) => [...current, { role: "user", text: message }]);
    setLoading(true);

    try {
      const data = await askAi(message);
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: data.reply,
          suggestions: data.suggestions || [],
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ASK AI could not answer right now.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await sendMessage(input);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-6">
      <section className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_18px_50px_rgba(23,37,84,0.06)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 md:px-6">
          <div>
            <h1 className="text-sm font-semibold text-navy">ASK AI</h1>
            <p className="text-xs text-muted">Answers from live database listings</p>
          </div>
          <span className="rounded-full bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary">
            Online
          </span>
        </div>

        <div className="flex min-h-[420px] flex-col bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 md:px-6">
            {messages.length === 0 ? (
              <div className="mx-auto flex max-w-xl flex-col items-center py-10 text-center">
                <h2 className="text-lg font-semibold text-navy">What kind of stay do you need?</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Start with a ready prompt, or type your own question about location, budget, or facilities.
                </p>
                <div className="mt-6 grid w-full gap-3 sm:grid-cols-3">
                  {quickPrompts.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => sendMessage(item.prompt)}
                      className="rounded-2xl border border-line bg-white px-4 py-4 text-left transition hover:border-primary hover:shadow-sm"
                    >
                      <p className="text-sm font-semibold text-navy">{item.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className="space-y-2">
                <div className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-3xl px-4 py-3 text-sm leading-6 md:max-w-[75%] ${
                      message.role === "user"
                        ? "rounded-br-md bg-primary text-white"
                        : "rounded-bl-md border border-line bg-white text-navy shadow-sm"
                    }`}
                  >
                    {message.role === "assistant" ? renderReplyText(message.text) : message.text}
                  </div>
                </div>

                {message.role === "assistant" && message.suggestions && message.suggestions.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {message.suggestions.map((item) => (
                      <Link
                        key={item.id}
                        href={item.link}
                        className="inline-flex items-center rounded-2xl border border-line bg-white px-3 py-2 text-xs font-medium text-navy transition hover:border-primary hover:text-primary"
                      >
                        <span>
                          {item.name}
                          <span className="mt-0.5 block text-[11px] font-normal text-muted">
                            {item.location.split(",")[0]} · {formatRwf(item.pricePerNightRWF)}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            {loading ? <p className="text-sm text-muted">Checking live listings...</p> : null}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSubmit} className="border-t border-line bg-white px-4 py-4 md:px-6">
            {error ? (
              <p className="mb-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
            ) : null}
            <div className="flex items-end gap-3 rounded-2xl border border-line bg-page p-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about location, budget, or facilities..."
                className="min-h-11 flex-1 bg-transparent px-3 py-2 text-sm text-navy placeholder:text-muted"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex h-11 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
              >
                Ask
              </button>
            </div>
            <p className="mt-3 text-xs text-muted">
              Tips: mention city, max price in RWF, and facilities like WiFi or parking.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
