import { useState } from "react";
import type { FormEvent } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import "./PortfolioAssistant.css";

type Message = { role: "user" | "assistant"; content: string };

const starters = [
  "What kind of software does Benjamin build?",
  "Tell me about MCP Hub.",
  "What are his strongest technical areas?",
];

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
        <div className="assistant-head"><div className="assistant-avatar"><Sparkles size={17} /></div><div><strong>Ask about Benjamin</strong><small>Portfolio questions</small></div><button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={18} /></button></div>
        <div className="assistant-messages" aria-live="polite">
          {messages.length === 0 && <div className="assistant-welcome"><span className="assistant-welcome-icon"><Bot size={23} /></span><h3>What would you like to know?</h3><p>Ask me about projects, experience, tools or the problems I enjoy solving.</p><div className="assistant-starters">{starters.map(item => <button key={item} onClick={() => void sendMessage(undefined, item)}>{item}<span>↗</span></button>)}</div></div>}
          {messages.map((message, index) => <div className={message.role === "user" ? "assistant-message user-message" : "assistant-message"} key={index}>{message.content}</div>)}
          {busy && <div className="assistant-message assistant-loading"><i /><i /><i /> Thinking</div>}
          {error && <p className="assistant-error" role="alert">{error}</p>}
        </div>
        <form className="assistant-form" onSubmit={sendMessage}><input value={input} onChange={event => setInput(event.target.value)} placeholder="Ask me anything..." aria-label="Your question" maxLength={1200} disabled={busy} /><button type="submit" aria-label="Send message" disabled={busy || !input.trim()}><Send size={16} /></button></form>
        <div className="assistant-disclaimer">Answers are generated from the information on this site.</div>
      </section>}
      <button className="assistant-launcher" onClick={() => setOpen(!open)} aria-label={open ? "Close AI assistant" : "Open AI assistant"} aria-expanded={open}><span>{open ? <X size={21} /> : <MessageCircle size={21} />}</span>{!open && <span className="launcher-label">Ask about my work</span>}</button>
    </>
  );
};

export default PortfolioAssistant;
