import { MessageCircle, X, Minus, Send, Trash2, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDemo } from "./demo-provider";
import { saathiReply } from "@/lib/homepilot";
export function Saathi() {
  const { state, update } = useDemo();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: "nearest" });
  }, [state.chat, typing, open]);
  const send = (value: string) => {
    if (!value.trim() || typing) return;
    const chat = [...state.chat, { role: "user" as const, text: value.trim() }];
    update({ chat });
    setText("");
    setTyping(true);
    timer.current = setTimeout(() => {
      update({ chat: [...chat, { role: "assistant", text: saathiReply(value, state.language) }] });
      setTyping(false);
    }, 450);
  };
  return (
    <div className="saathi no-print">
      {open ? (
        <section className="chat-window" aria-label="Saathi help assistant">
          <header>
            <span className="chat-avatar">
              <Sparkles size={20} />
            </span>
            <div>
              <strong>Saathi</strong>
              <small>Your interior help assistant.</small>
            </div>
            <button
              className="icon-button"
              aria-label="Minimise chat"
              onClick={() => setOpen(false)}
            >
              <Minus size={18} />
            </button>
            <button className="icon-button" aria-label="Close chat" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </header>
          <div className="chat-tools">
            <span className="demo-label">Demo Assistant mode</span>
            <select
              aria-label="Assistant language"
              value={state.language}
              onChange={(e) => update({ language: e.target.value })}
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Hinglish</option>
            </select>
            <button
              className="icon-button"
              aria-label="Clear chat"
              disabled={typing}
              onClick={() => update({ chat: [] })}
            >
              <Trash2 size={15} />
            </button>
          </div>
          <div className="chat-messages" aria-live="polite">
            <div className="bubble assistant">
              Hi, I’m Saathi. A home decision has a lot of moving parts. What’s on your mind?
              <small>Local knowledge-based help, not live AI.</small>
            </div>
            {state.chat.map((m, i) => (
              <div className={`bubble ${m.role}`} key={i}>
                {m.text}
              </div>
            ))}
            {typing && <div className="bubble assistant typing">Saathi is typing…</div>}
            <div ref={end} />
          </div>
          {state.chat.length === 0 && (
            <div className="suggestions">
              {[
                "What costs should I plan for?",
                "How do I compare quotations?",
                "Help with family priorities",
              ].map((q) => (
                <button key={q} onClick={() => send(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
          >
            <input
              aria-label="Message Saathi"
              placeholder="Ask me anything about your interiors…"
              value={text}
              maxLength={1000}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              className="send-button"
              aria-label="Send message"
              disabled={typing || !text.trim()}
            >
              <Send size={18} />
            </button>
          </form>
          <div className="chat-note">Illustrative guidance. Verify details with your designer.</div>
        </section>
      ) : (
        <button className="help-button" onClick={() => setOpen(true)}>
          <MessageCircle size={19} /> Need help? <span className="help-dot" />
        </button>
      )}
    </div>
  );
}
