"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { GREETING, QUICK_REPLIES, getBotReply, ChatMessage } from "@/lib/chatbot";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "bot", text: GREETING }]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value) return;
    const reply = getBotReply(value);
    setMessages((prev) => [...prev, { role: "user", text: value }, { role: "bot", text: reply }]);
    setInput("");
  };

  return (
    <>
      <button className="chatbot-toggle" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close chat" : "Open chat"}>
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="chatbot-panel"
            initial={{ opacity: 0, y: 16, scale: .96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: .96 }}
            transition={{ duration: .22 }}
            role="dialog"
            aria-label="Portfolio assistant"
          >
            <div className="chatbot-header">
              <span className="chatbot-dot" />
              <div>
                <b>Assistant</b>
                <small>Ask about skills, experience, or contact info</small>
              </div>
            </div>

            <div className="chatbot-messages" ref={listRef}>
              {messages.map((m, i) => (
                <div key={i} className={`chatbot-bubble ${m.role}`}>
                  {m.text.split("\n").map((line, j) => <p key={j}>{line}</p>)}
                </div>
              ))}
            </div>

            <div className="chatbot-quick">
              {QUICK_REPLIES.map((q) => (
                <button key={q} onClick={() => send(q)}>{q}</button>
              ))}
            </div>

            <form
              className="chatbot-input-row"
              onSubmit={(e) => { e.preventDefault(); send(input); }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                aria-label="Message"
              />
              <button type="submit" aria-label="Send"><Send size={16} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
