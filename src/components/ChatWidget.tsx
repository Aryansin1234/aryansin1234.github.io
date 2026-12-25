import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowUp, FiChevronDown } from "react-icons/fi";
import ReactMarkdown from "react-markdown";
import axios from "axios";
import { Visi, createVisi, type VisiStore } from "visi-react";
import { useTheme } from "../context/theme-context";

type Message = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What has Aryan shipped at SAP?",
  "Tell me about the CREW agent platform",
  "Why is he a fit for Forward Deployed roles?",
  "What's his cloud & DevOps stack?",
];

const TYPE_SPEED = 12;

function useTypewriter(text: string, active: boolean, speed = TYPE_SPEED) {
  const [displayed, setDisplayed] = useState(active ? "" : text);
  useEffect(() => {
    if (!active) {
      setDisplayed(text);
      return;
    }
    let i = 0;
    setDisplayed("");
    const iv = window.setInterval(() => {
      i += 2;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) window.clearInterval(iv);
    }, speed);
    return () => window.clearInterval(iv);
  }, [text, active, speed]);
  return displayed;
}

function MdBubble({ content, animate }: { content: string; animate: boolean }) {
  const text = useTypewriter(content, animate);
  return <ReactMarkdown>{text}</ReactMarkdown>;
}

let sharedVisi: VisiStore | null = null;
function getVisi() {
  if (!sharedVisi) {
    sharedVisi = createVisi({
      figure: "visitor",
      restingMood: "calm",
      colours: {
        // champagne-gold palette per feeling, listed top of head → bottom of body
        feelings: {
          neutral: ["#f1e4c8", "#c9a66b", "#3a2f22"],
          calm: ["#f4e7cc", "#d6b47a", "#3d3122"],
          warm: ["#ffe9c2", "#e0b56e", "#4a3420"],
          curious: ["#f6ecd2", "#cfae74", "#2f2a22"],
          delighted: ["#fff1d0", "#ecc27a", "#5a3e1f"],
          unsure: ["#e6dccb", "#b39a72", "#2c271f"],
          startled: ["#fff6e0", "#e8c98e", "#463624"],
          angry: ["#f2c9a6", "#c47a45", "#3a2116"],
          deflated: ["#d9cfbf", "#9c8a6c", "#24201b"],
          docile: ["#efe6d6", "#c8b08a", "#352d23"],
          disdainful: ["#e2d5bf", "#a98c5e", "#2a241c"],
        },
      },
    });
  }
  return sharedVisi;
}

export default function ChatWidget() {
  const { theme } = useTheme();
  const [visi] = useState(getVisi);

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [latestIdx, setLatestIdx] = useState(-1);
  const [atBottom, setAtBottom] = useState(true);
  const [typing, setTyping] = useState(false);
  const [status, setStatus] = useState("Online");

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idleTimer = useRef<number>(0);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, scrollToBottom]);

  useEffect(() => {
    if (open) {
      visi.listen();
      visi.feel("warm", { hold: 2.2 });
      visi.accent("soft-nod");
      setStatus("Listening");
      const id = window.setTimeout(() => inputRef.current?.focus(), 300);
      return () => window.clearTimeout(id);
    }
    visi.idle();
    setStatus("Online");
  }, [open, visi]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => window.clearTimeout(idleTimer.current), []);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 40);
  };

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;
      const next: Message[] = [...messages, { role: "user", content: trimmed }];
      setMessages(next);
      setInput("");
      setTyping(false);
      setLoading(true);
      window.clearTimeout(idleTimer.current);
      visi.think();
      visi.feel("curious");
      setStatus("Thinking");
      try {
        const { data } = await axios.post("/api/chat", { messages: next });
        const reply: string = data.reply ?? "No response";
        const full = [...next, { role: "assistant" as const, content: reply }];
        setMessages(full);
        setLatestIdx(full.length - 1);
        visi.speak();
        visi.feel("delighted", { hold: 1.6 });
        setStatus("Answering");
        const speakFor = Math.min(9000, (reply.length / 2) * TYPE_SPEED + 600);
        idleTimer.current = window.setTimeout(() => {
          visi.listen();
          visi.accent("soft-nod");
          setStatus("Listening");
        }, speakFor);
      } catch {
        const full = [...next, { role: "assistant" as const, content: "Something went wrong. Please try again." }];
        setMessages(full);
        setLatestIdx(full.length - 1);
        visi.listen();
        visi.feel("unsure", { hold: 3 });
        visi.accent("shake");
        setStatus("Listening");
      } finally {
        setLoading(false);
      }
    },
    [messages, loading, visi],
  );

  const onInput = (v: string) => {
    setInput(v);
    const isTyping = v.length > 0;
    if (isTyping !== typing) setTyping(isTyping);
    if (isTyping && visi.state.activity !== "listening" && !loading) {
      visi.listen();
      setStatus("Listening");
    }
  };

  const onLauncherEnter = () => {
    if (open) return;
    visi.feel("curious", { hold: 1.4 });
    visi.accent("glance");
  };

  return (
    <div className={`chat ${theme}`}>
      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-panel"
            role="dialog"
            aria-label="Ask about Aryan"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <header className="chat-head">
              <div className="chat-face">
                <Visi visi={visi} framing="face" target={typing ? inputRef : null} label="Aryan's assistant" />
              </div>
              <div className="chat-title">
                <strong>Ask about Aryan</strong>
                <span className="mono">
                  <span className={`chat-state chat-state--${status.toLowerCase()}`} />
                  {status}
                </span>
              </div>
              <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
                <FiX />
              </button>
            </header>

            <div className="chat-body" ref={scrollRef} onScroll={handleScroll} data-lenis-prevent>
              {messages.length === 0 && (
                <div className="chat-welcome">
                  <div className="chat-hero-face">
                    <Visi visi={visi} framing="bust" target={typing ? inputRef : null} label="Aryan's assistant" />
                  </div>
                  <p className="chat-hello">Hey — I'm Aryan's agent.</p>
                  <p className="chat-sub">
                    Ask me about his work, stack, or how he'd plug into your team. I answer from his portfolio only.
                  </p>
                  <span className="mono chat-try">Try asking</span>
                  <div className="chat-suggestions">
                    {SUGGESTIONS.map((s, i) => (
                      <motion.button
                        key={s}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.06 }}
                        onClick={() => send(s)}
                        className="chat-suggestion"
                      >
                        {s}
                        <FiArrowUp />
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  className={`chat-msg chat-msg--${m.role}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="mono chat-who">{m.role === "user" ? "You" : "Agent"}</span>
                  <div className="chat-bubble">
                    {m.role === "assistant" ? <MdBubble content={m.content} animate={i === latestIdx} /> : m.content}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <div className="chat-msg chat-msg--assistant">
                  <span className="mono chat-who">Agent</span>
                  <div className="chat-bubble chat-typing">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              )}
            </div>

            <AnimatePresence>
              {!atBottom && messages.length > 0 && (
                <motion.button
                  className="chat-latest"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  onClick={scrollToBottom}
                >
                  <FiChevronDown /> Latest
                </motion.button>
              )}
            </AnimatePresence>

            <form
              className="chat-input"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => onInput(e.target.value)}
                placeholder="Ask something about Aryan…"
                aria-label="Message"
              />
              <button type="submit" disabled={!input.trim() || loading} aria-label="Send">
                <FiArrowUp />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className={`chat-launcher ${open ? "is-open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={onLauncherEnter}
        aria-label={open ? "Close chat" : "Ask about Aryan"}
        data-magnetic="0.25"
      >
        <span className="chat-launcher-face">
          <Visi visi={visi} framing="face" label="Aryan's assistant" />
        </span>
        <span className="chat-launcher-label">
          <span className="chat-launcher-dot" />
          {open ? "Close" : "Ask my agent"}
        </span>
      </button>
    </div>
  );
}
