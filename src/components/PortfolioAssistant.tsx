import { Fragment, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import "./PortfolioAssistant.css";

type Message = { role: "user" | "assistant"; content: string };

const starters = [
  "What kind of software does Benjamin build?",
  "Tell me about MCP Hub.",
  "What are his strongest technical areas?",
];

const inlineToken = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_|\x60[^\x60]+\x60|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(inlineToken)) {
    const token = match[0];
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push(text.slice(lastIndex, index));

    if (token.startsWith("**") || token.startsWith("__")) {
      parts.push(<strong key={index}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*") || token.startsWith("_")) {
      parts.push(<em key={index}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("`")) {
      parts.push(<code key={index}>{token.slice(1, -1)}</code>);
    } else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link && /^https?:\/\//i.test(link[2])) {
        parts.push(<a key={index} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a>);
      } else {
        parts.push(token);
      }
    }
    lastIndex = index + token.length;
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

function MessageContent({ content }: { content: string }) {
  const lines = content.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const Heading = level === 1 ? "h3" : level === 2 ? "h4" : "h5";
      blocks.push(<Heading key={index}>{renderInline(heading[2])}</Heading>);
      index += 1;
      continue;
    }

    const isOrdered = /^\d+[.)]\s+/.test(line);
    const isBullet = /^[-*+]\s+/.test(line);
    if (isOrdered || isBullet) {
      const items: ReactNode[] = [];
      while (index < lines.length) {
        const itemLine = lines[index].trim();
        const itemMatch = isOrdered
          ? itemLine.match(/^\d+[.)]\s+(.+)$/)
          : itemLine.match(/^[-*+]\s+(.+)$/);
        if (!itemMatch) break;
        items.push(<li key={index}>{renderInline(itemMatch[1])}</li>);
        index += 1;
      }
      blocks.push(isOrdered ? <ol key={index}>{items}</ol> : <ul key={index}>{items}</ul>);
      continue;
    }

    const paragraph: string[] = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() &&
      !/^(#{1,3})\s+/.test(lines[index].trim()) &&
      !/^[-*+]\s+/.test(lines[index].trim()) &&
      !/^\d+[.)]\s+/.test(lines[index].trim())) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push(<p key={index}>{renderInline(paragraph.join(" "))}</p>);
  }

  return <div className="assistant-message-content">{blocks.map((block, index) => <Fragment key={index}>{block}</Fragment>)}</div>;
}

const PortfolioAssistant = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const edgeFunctions = supabase.functions as unknown as {
    invoke: (name: string, options: { body: { messages: Message[] } }) => Promise<{ data: { reply?: string } | null; error: Error | null }>;
  };

  const sendMessage = async (event?: FormEvent, prompt?: string) => {
    event?.preventDefault();
    const question = (prompt ?? input).trim();
    if (!question || busy) return;
    if (!isSupabaseConfigured) {
      setError("The AI assistant is not connected yet. The site owner needs to configure the Supabase project.");
      return;
    }
    const nextMessages: Message[] = [...messages, { role: "user", content: question }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const { data, error: invokeError } = await edgeFunctions.invoke("portfolio-assistant", {
        body: { messages: nextMessages.slice(-8) },
      });
      if (invokeError) throw invokeError;
      if (!data?.reply) throw new Error("The assistant returned an empty response.");
      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message.includes("Failed to fetch") ? "The assistant is not connected yet. Please try again later." : message);
      setMessages(nextMessages);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {open && <section className="assistant-panel" aria-label="Ask the portfolio assistant">
        <div className="assistant-head">
          <div className="assistant-avatar"><Sparkles size={17} /></div>
          <div><strong>Ask about Benjamin</strong><small>Portfolio questions</small></div>
          <button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={18} /></button>
        </div>
        <div className="assistant-messages" aria-live="polite">
          {messages.length === 0 && <div className="assistant-welcome">
            <span className="assistant-welcome-icon"><Bot size={23} /></span>
            <h3>What would you like to know?</h3>
            <p>Ask me about projects, experience, tools or the problems I enjoy solving.</p>
            <div className="assistant-starters">{starters.map(item => <button key={item} onClick={() => void sendMessage(undefined, item)}>{item}<span>↗</span></button>)}</div>
          </div>}
          {messages.map((message, index) => (
            <div className={message.role === "user" ? "assistant-message user-message" : "assistant-message"} key={index}>
              <MessageContent content={message.content} />
            </div>
          ))}
          {busy && <div className="assistant-message assistant-loading"><i /><i /><i /> Thinking</div>}
          {error && <p className="assistant-error" role="alert">{error}</p>}
        </div>
        <form className="assistant-form" onSubmit={sendMessage}>
          <textarea value={input} onChange={event => setInput(event.target.value)} placeholder="Ask me anything..." aria-label="Your question" maxLength={1200} rows={2} enterKeyHint="enter" disabled={busy} />
          <button type="submit" aria-label="Send message" disabled={busy || !input.trim()}><Send size={16} /></button>
        </form>
        <div className="assistant-disclaimer">Answers are generated from the information on this site.</div>
      </section>}
      <button className="assistant-launcher" onClick={() => setOpen(!open)} aria-label={open ? "Close AI assistant" : "Open AI assistant"} aria-expanded={open}>
        <span>{open ? <X size={21} /> : <MessageCircle size={21} />}</span>{!open && <span className="launcher-label">Ask about my work</span>}
      </button>
    </>
  );
};

export default PortfolioAssistant;
