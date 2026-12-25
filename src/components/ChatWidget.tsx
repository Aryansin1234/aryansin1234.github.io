import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowUp, FiChevronDown } from "react-icons/fi";
import ReactMarkdown from "react-markdown";
import { answer } from "../lib/chatKnowledge";
import { Visi, createVisi, type VisiStore } from "visi-react";
import { useTheme } from "../context/theme-context";

type Message = { role: "user" | "assistant"; content: string; follow?: string[] };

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
  return (
    <ReactMarkdown
      components={{
        a: ({ href, children }) => (
          <a href={href} target={href?.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
            {children}
          </a>
        ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

let sharedVisi: VisiStore | null = null;
function getVisi() {
  if (!sharedVisi) {
    sharedVisi = createVisi({
      figure: "visitor",
      restingMood: "calm",
      colours: {
        // electric-blue / violet palette per feeling, listed top of head → bottom of body
        feelings: {
          neutral: ["#e1e6ff", "#7390ff", "#1c2240"],
          calm: ["#e6eaff", "#7f9aff", "#1f2546"],
          warm: ["#f1e6ff", "#a98cff", "#2a1f46"],
          curious: ["#e3f0ff", "#6fa8ff", "#1a2a44"],
          delighted: ["#f3e9ff", "#c08bff", "#33204d"],
          unsure: ["#dfe1ea", "#8b93b3", "#20232f"],
          startled: ["#eef1ff", "#94abff", "#232a4a"],
          angry: ["#f6dde8", "#e0609a", "#3d1a2a"],
          deflated: ["#d6d8e0", "#7c8299", "#1d1f27"],
          docile: ["#e8e9f2", "#a3abc9", "#262a38"],
          disdainful: ["#dcdcea", "#8a84b0", "#22202f"],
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
  const lastTopic = useRef<string | undefined>(undefined);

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
      // answers are local; a short pause keeps the "thinking" beat readable
      await new Promise((r) => window.setTimeout(r, 450 + Math.random() * 450));
      const res = answer(trimmed, lastTopic.current);
      lastTopic.current = res.id ?? lastTopic.current;
      const reply = res.content;
      const full = [...next, { role: "assistant" as const, content: reply, follow: res.follow }];
      setMessages(full);
      setLatestIdx(full.length - 1);
      visi.speak();
      visi.feel(res.id ? "delighted" : "unsure", { hold: 1.6 });
      if (!res.id) visi.accent("shake");
      setStatus("Answering");
      const speakFor = Math.min(9000, (reply.length / 2) * TYPE_SPEED + 600);
      idleTimer.current = window.setTimeout(() => {
        visi.listen();
        visi.accent("soft-nod");
        setStatus("Listening");
      }, speakFor);
      setLoading(false);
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
                    Ask me about his work at SAP, his projects, his stack or how to reach him. I answer from his portfolio only.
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
                  {m.role === "assistant" && i === messages.length - 1 && !loading && !!m.follow?.length && (
                    <motion.div
                      className="chat-follow"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(2.4, (m.content.length / 2) * (TYPE_SPEED / 1000) + 0.2) }}
                    >
                      {m.follow.map((f) => (
                        <button key={f} className="chat-follow-btn" onClick={() => send(f)}>
                          {f}
                        </button>
                      ))}
                    </motion.div>
                  )}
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
