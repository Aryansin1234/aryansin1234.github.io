import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiSend, FiChevronDown } from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import { HiSparkles } from "react-icons/hi2";
import { useTheme } from "../context/theme-context";
import ReactMarkdown from "react-markdown";
import axios from "axios";

type Message = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "🚀 What projects has Aryan built?",
  "🛠️ What's his tech stack?",
  "💼 Where does Aryan work?",
  "🎓 Tell me about his background",
];

function useTypewriter(text: string, active: boolean, speed = 12) {
  const [displayed, setDisplayed] = useState("");
  const idx = useRef(0);
  useEffect(() => {
    if (!active) { setDisplayed(text); return; }
    idx.current = 0;
    setDisplayed("");
    const iv = setInterval(() => {
      idx.current += 1;
      setDisplayed(text.slice(0, idx.current));
      if (idx.current >= text.length) clearInterval(iv);
    }, speed);
    return () => clearInterval(iv);
  }, [text, active, speed]);
  return displayed;
}

function MdBubble({ content, animate, isDark, isMobile }: { content: string; animate: boolean; isDark: boolean; isMobile: boolean }) {
  const text = useTypewriter(content, animate);
  const tc = isDark ? "rgba(240,238,255,0.9)" : "#1a1a2e";
  const fs = isMobile ? "1.35rem" : "1.5rem";
  return (
    <ReactMarkdown components={{
      p: ({ children }) => <p style={{ margin: "0 0 0.9rem", fontSize: fs, lineHeight: 1.7, color: tc }}>{children}</p>,
      ul: ({ children }) => <ul style={{ margin: "0 0 0.9rem", padding: 0, listStyle: "none" }}>{children}</ul>,
      ol: ({ children }) => <ol style={{ margin: "0 0 0.9rem", paddingLeft: "1.8rem", fontSize: fs, lineHeight: 1.7, color: tc }}>{children}</ol>,
      li: ({ children }) => (
        <li style={{ display: "flex", alignItems: "flex-start", gap: "0.7rem", marginBottom: "0.5rem", fontSize: fs, lineHeight: 1.65, color: tc }}>
          <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--orange)", flexShrink: 0, marginTop: "0.6rem" }} />
          <span>{children}</span>
        </li>
      ),
      strong: ({ children }) => <strong style={{ fontWeight: 700, color: "var(--orange)" }}>{children}</strong>,
      h1: ({ children }) => <h1 style={{ fontSize: isMobile ? "1.6rem" : "1.8rem", fontWeight: 800, color: tc, margin: "0.4rem 0 0.8rem", paddingBottom: "0.5rem", borderBottom: `1px solid ${isDark ? "rgba(157,170,242,0.15)" : "rgba(157,170,242,0.25)"}` }}>{children}</h1>,
      h2: ({ children }) => <h2 style={{ fontSize: isMobile ? "1.5rem" : "1.65rem", fontWeight: 700, color: tc, margin: "0.3rem 0 0.7rem" }}>{children}</h2>,
      h3: ({ children }) => <h3 style={{ fontSize: isMobile ? "1.4rem" : "1.5rem", fontWeight: 600, color: "var(--lightblue)", margin: "0.3rem 0 0.5rem" }}>{children}</h3>,
      code: ({ children }) => <code style={{ fontSize: isMobile ? "1.2rem" : "1.3rem", fontFamily: "monospace", padding: "0.15rem 0.4rem", borderRadius: "4px", background: isDark ? "rgba(157,170,242,0.15)" : "rgba(157,170,242,0.18)", color: "var(--orange)" }}>{children}</code>,
      hr: () => <hr style={{ margin: "1rem 0", border: "none", borderTop: `1px solid ${isDark ? "rgba(157,170,242,0.15)" : "rgba(157,170,242,0.2)"}` }} />,
    }}>
      {text}
    </ReactMarkdown>
  );
}

export default function ChatWidget() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [open, setOpen]       = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const [latestIdx, setLatestIdx] = useState(-1);
  const [atBottom, setAtBottom]   = useState(true);
  const [isMobile, setIsMobile]   = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLInputElement>(null);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, loading, scrollToBottom]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);

  // Lock body scroll on mobile when panel is open
  useEffect(() => {
    if (isMobile) {
      document.body.style.overflow = open ? "hidden" : "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open, isMobile]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 40);
  };

  const send = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const next: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const { data } = await axios.post("/api/chat", { messages: next });
      const full = [...next, { role: "assistant" as const, content: data.reply }];
      setMessages(full);
      setLatestIdx(full.length - 1);
    } catch {
      const full = [...next, { role: "assistant" as const, content: "Something went wrong. Please try again." }];
      setMessages(full);
      setLatestIdx(full.length - 1);
    } finally {
      setLoading(false);
    }
  }, [messages, loading]);

  // Block wheel from bubbling to page — always preventDefault, manually scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !open) return;
    const block = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      el.scrollTop += e.deltaY;
    };
    el.addEventListener("wheel", block, { passive: false });
    return () => el.removeEventListener("wheel", block);
  }, [open]);

  // ── colours
  const panelBg  = isDark ? "#0d1525" : "#f5f6ff";
  const headerBg = isDark ? "#111827" : "#ffffff";
  const inputBg  = isDark ? "#111827" : "#ffffff";
  const aiBubBg  = isDark ? "#161f33" : "#ffffff";
  const aiBubBor = isDark ? "rgba(157,170,242,0.14)" : "rgba(157,170,242,0.32)";
  const borderCol= isDark ? "rgba(157,170,242,0.14)" : "rgba(157,170,242,0.3)";

  // ── panel geometry
  const panelStyle: React.CSSProperties = isMobile
    ? {
        position: "fixed",
        left: 0, right: 0,
        bottom: "5.5rem",
        height: "72dvh",
        borderRadius: "20px 20px 0 0",
        background: panelBg,
        border: `1.5px solid ${borderCol}`,
        borderBottom: "none",
        boxShadow: isDark
          ? "0 -20px 60px rgba(0,0,0,0.6)"
          : "0 -20px 60px rgba(26,34,56,0.15)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        zIndex: 9990,
      }
    : {
        position: "fixed",
        bottom: "9.6rem",
        left: "2.4rem",
        width: "clamp(360px, 88vw, 480px)",
        height: "clamp(540px, 78vh, 680px)",
        background: panelBg,
        borderRadius: "24px",
        border: `1.5px solid ${borderCol}`,
        boxShadow: isDark
          ? "0 40px 100px rgba(0,0,0,0.75), 0 0 0 1px rgba(157,170,242,0.06)"
          : "0 40px 100px rgba(26,34,56,0.18), 0 0 0 1px rgba(157,170,242,0.15)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        zIndex: 9990,
      };

  const fabBottom = isMobile ? "6.5rem" : "2.4rem";
  const fabLeft   = isMobile ? undefined  : "2.4rem";
  const fabRight  = isMobile ? "1.6rem"   : undefined;

  return (
    <>
      {/* ── Mobile backdrop ── */}
      <AnimatePresence>
        {open && isMobile && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 9988, backdropFilter: "blur(2px)" }}
          />
        )}
      </AnimatePresence>

      {/* ── FAB — hidden on mobile when open ── */}
      {(!isMobile || !open) && (
      <div style={{ position: "fixed", bottom: fabBottom, left: fabLeft, right: fabRight, zIndex: 9991 }}>
        {/* Tooltip — desktop only */}
        <AnimatePresence>
          {!open && !isMobile && (
            <motion.div
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              transition={{ delay: 1.8 }}
              style={{
                position: "absolute", left: "calc(100% + 1.2rem)", top: "50%", transform: "translateY(-50%)",
                whiteSpace: "nowrap", padding: "0.7rem 1.3rem", borderRadius: "999px",
                background: isDark ? "#111827" : "white",
                border: `1px solid ${borderCol}`,
                color: isDark ? "#f0eeff" : "#1a1a2e",
                fontSize: "1.3rem", fontWeight: 600,
                boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                pointerEvents: "none",
                display: "flex", alignItems: "center", gap: "0.5rem",
              }}
            >
              <HiSparkles size={13} color="var(--orange)" /> Ask about Aryan
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setOpen(v => !v)}
          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
          style={{
            position: "relative",
            width: isMobile ? "5.6rem" : "6.4rem",
            height: isMobile ? "5.6rem" : "6.4rem",
            borderRadius: "20px",
            background: open
              ? "linear-gradient(135deg, #1a2238 0%, #0c1220 100%)"
              : "linear-gradient(135deg, var(--orange) 0%, #ff8c5a 100%)",
            border: open ? `1.5px solid ${borderCol}` : "none",
            boxShadow: open
              ? "0 8px 24px rgba(0,0,0,0.35)"
              : "0 10px 30px rgba(255,106,61,0.48), 0 0 0 4px rgba(255,106,61,0.12)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            transition: "background 0.25s, box-shadow 0.25s",
          }}
        >
          {!open && (
            <span className="animate-ping" style={{
              position: "absolute", inset: 0, borderRadius: "20px",
              background: "var(--orange)", opacity: 0.15,
            }} />
          )}
          <AnimatePresence mode="wait">
            {open
              ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.14 }} style={{ color: "var(--lightblue)" }}><FiX size={isMobile ? 22 : 26} /></motion.span>
              : <motion.span key="bot" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.14 }} style={{ color: "white" }}><RiRobot2Line size={isMobile ? 24 : 28} /></motion.span>
            }
          </AnimatePresence>
        </motion.button>
      </div>
      )}

      {/* ── Panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={isMobile ? { y: "100%" } : { opacity: 0, y: 28, scale: 0.93 }}
            animate={isMobile ? { y: 0 } : { opacity: 1, y: 0, scale: 1 }}
            exit={isMobile ? { y: "100%" } : { opacity: 0, y: 28, scale: 0.93 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={panelStyle}
          >
            {/* ─── Header ─── */}
            <div style={{
              flexShrink: 0, background: headerBg,
              borderBottom: `1.5px solid ${borderCol}`,
              padding: isMobile ? "1.4rem 1.6rem" : "1.6rem 2rem",
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1.2rem" }}>
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div style={{
                    width: isMobile ? "4rem" : "4.8rem",
                    height: isMobile ? "4rem" : "4.8rem",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--orange) 0%, #ffb347 100%)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "white", fontWeight: 900,
                    fontSize: isMobile ? "1.3rem" : "1.5rem",
                    boxShadow: "0 0 0 3px rgba(255,106,61,0.2), 0 0 16px rgba(255,106,61,0.3)",
                  }}>AS</div>
                  <span style={{
                    position: "absolute", bottom: 1, right: 1,
                    width: "1rem", height: "1rem", borderRadius: "50%",
                    background: "#22c55e", border: `2px solid ${headerBg}`,
                    boxShadow: "0 0 5px rgba(34,197,94,0.7)",
                  }} />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ fontSize: isMobile ? "1.45rem" : "1.6rem", fontWeight: 800, color: isDark ? "#f0eeff" : "#1a1a2e", lineHeight: 1.2 }}>
                      Ask About Aryan
                    </span>
                    <HiSparkles size={15} color="var(--orange)" />
                  </div>
                  <span style={{ fontSize: isMobile ? "1.1rem" : "1.2rem", color: "var(--lightblue)", lineHeight: 1.4, display: "block", marginTop: "0.15rem" }}>
                    AI-powered portfolio assistant
                  </span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                style={{
                  width: isMobile ? "3.2rem" : "3.6rem",
                  height: isMobile ? "3.2rem" : "3.6rem",
                  borderRadius: "50%",
                  background: isDark ? "rgba(255,255,255,0.07)" : "rgba(26,34,56,0.06)",
                  border: `1px solid ${borderCol}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", color: isDark ? "rgba(255,255,255,0.55)" : "rgba(26,34,56,0.45)",
                  flexShrink: 0,
                }}
              >
                <FiX size={16} />
              </button>
            </div>

            {/* ─── Messages ─── */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              style={{
                flex: 1, minHeight: 0,
                overflowY: "auto", overflowX: "hidden",
                overscrollBehavior: "contain",
                background: panelBg,
                padding: isMobile ? "1.6rem 1.4rem 0.8rem" : "2rem 2rem 1rem",
                display: "flex", flexDirection: "column",
                gap: isMobile ? "1.2rem" : "1.6rem",
                scrollbarWidth: "thin",
                scrollbarColor: isDark ? "rgba(157,170,242,0.18) transparent" : "rgba(157,170,242,0.25) transparent",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {/* Welcome */}
              {messages.length === 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? "1.2rem" : "1.6rem" }}>
                  <motion.div
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
                    style={{
                      borderRadius: "18px",
                      padding: isMobile ? "2rem 1.8rem" : "2.8rem 2.4rem",
                      textAlign: "center",
                      background: isDark
                        ? "linear-gradient(135deg, rgba(157,170,242,0.07) 0%, rgba(255,106,61,0.05) 100%)"
                        : "linear-gradient(135deg, rgba(157,170,242,0.1) 0%, rgba(255,106,61,0.04) 100%)",
                      border: `1.5px dashed ${isDark ? "rgba(157,170,242,0.18)" : "rgba(157,170,242,0.3)"}`,
                    }}
                  >
                    <div style={{
                      width: isMobile ? "4.4rem" : "5.6rem",
                      height: isMobile ? "4.4rem" : "5.6rem",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, var(--orange) 0%, #ffb347 100%)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 1.4rem",
                      boxShadow: "0 8px 24px rgba(255,106,61,0.3)",
                    }}>
                      <RiRobot2Line size={isMobile ? 22 : 28} color="white" />
                    </div>
                    <p style={{ fontSize: isMobile ? "1.6rem" : "1.9rem", fontWeight: 800, color: isDark ? "#f0eeff" : "#1a1a2e", marginBottom: "0.6rem" }}>
                      Hi there! 👋
                    </p>
                    <p style={{ fontSize: isMobile ? "1.3rem" : "1.4rem", color: isDark ? "rgba(240,238,255,0.55)" : "rgba(26,26,46,0.55)", lineHeight: 1.65 }}>
                      I know everything about Aryan. What would you like to know?
                    </p>
                  </motion.div>

                  <p style={{ fontSize: "1.15rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: isDark ? "rgba(240,238,255,0.3)" : "rgba(26,26,46,0.3)", padding: "0 0.2rem" }}>
                    Try asking
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                    {SUGGESTIONS.map((s, i) => (
                      <motion.button
                        key={s}
                        initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.07 }}
                        onClick={() => send(s.replace(/^[^\s]+\s/, ""))}
                        whileHover={{ scale: 1.015, x: 3 }} whileTap={{ scale: 0.98 }}
                        style={{
                          textAlign: "left",
                          padding: isMobile ? "1.2rem 1.5rem" : "1.4rem 1.8rem",
                          borderRadius: "13px",
                          background: isDark ? "rgba(157,170,242,0.07)" : "#ffffff",
                          border: `1px solid ${isDark ? "rgba(157,170,242,0.15)" : "rgba(157,170,242,0.28)"}`,
                          color: isDark ? "rgba(240,238,255,0.82)" : "#1a1a2e",
                          fontSize: isMobile ? "1.3rem" : "1.35rem",
                          lineHeight: 1.4, cursor: "pointer",
                          boxShadow: isDark ? "none" : "0 2px 8px rgba(157,170,242,0.1)",
                        }}
                      >
                        {s}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages */}
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: m.role === "user" ? "flex-end" : "flex-start", gap: "0.4rem" }}
                >
                  <span style={{
                    fontSize: "1.1rem", fontWeight: 600,
                    color: isDark ? "rgba(157,170,242,0.4)" : "rgba(26,26,46,0.3)",
                    paddingLeft: m.role === "assistant" ? (isMobile ? "3.4rem" : "4rem") : 0,
                    paddingRight: m.role === "user" ? "0.3rem" : 0,
                  }}>
                    {m.role === "user" ? "You" : "Aryan's AI"}
                  </span>

                  <div style={{ display: "flex", alignItems: "flex-end", gap: "0.8rem", flexDirection: m.role === "user" ? "row-reverse" : "row", maxWidth: isMobile ? "92%" : "86%" }}>
                    {m.role === "assistant" && (
                      <div style={{
                        width: isMobile ? "2.8rem" : "3.2rem",
                        height: isMobile ? "2.8rem" : "3.2rem",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, var(--orange) 0%, #ffb347 100%)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "white", fontSize: "1rem", fontWeight: 900,
                        flexShrink: 0, marginBottom: "0.2rem",
                        boxShadow: "0 3px 10px rgba(255,106,61,0.3)",
                      }}>AS</div>
                    )}
                    <div style={
                      m.role === "user"
                        ? {
                            background: "linear-gradient(135deg, var(--orange) 0%, #ff8c5a 100%)",
                            color: "white",
                            padding: isMobile ? "1.1rem 1.4rem" : "1.4rem 1.8rem",
                            borderRadius: "18px", borderBottomRightRadius: "4px",
                            fontSize: isMobile ? "1.35rem" : "1.45rem",
                            lineHeight: 1.65,
                            boxShadow: "0 6px 20px rgba(255,106,61,0.25)",
                            wordBreak: "break-word",
                          }
                        : {
                            background: aiBubBg,
                            padding: isMobile ? "1.2rem 1.4rem" : "1.6rem 1.8rem",
                            borderRadius: "18px", borderBottomLeftRadius: "4px",
                            border: `1px solid ${aiBubBor}`,
                            boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 20px rgba(26,34,56,0.07)",
                            wordBreak: "break-word",
                          }
                    }>
                      {m.role === "assistant"
                        ? <MdBubble content={m.content} animate={i === latestIdx} isDark={isDark} isMobile={isMobile} />
                        : m.content
                      }
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing dots */}
              {loading && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ display: "flex", alignItems: "flex-end", gap: "0.8rem" }}>
                  <div style={{
                    width: isMobile ? "2.8rem" : "3.2rem",
                    height: isMobile ? "2.8rem" : "3.2rem",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--orange) 0%, #ffb347 100%)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "white", fontSize: "1rem", fontWeight: 900, flexShrink: 0,
                    boxShadow: "0 3px 10px rgba(255,106,61,0.3)",
                  }}>AS</div>
                  <div style={{
                    background: aiBubBg, border: `1px solid ${aiBubBor}`,
                    padding: "1.2rem 1.8rem", borderRadius: "18px", borderBottomLeftRadius: "4px",
                    display: "flex", gap: "0.55rem", alignItems: "center",
                    boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 20px rgba(26,34,56,0.07)",
                  }}>
                    {[0, 1, 2].map(j => (
                      <span key={j} className="animate-bounce" style={{
                        display: "inline-block", width: "0.8rem", height: "0.8rem",
                        borderRadius: "50%", background: "var(--lightblue)",
                        animationDelay: `${j * 0.18}s`,
                      }} />
                    ))}
                  </div>
                </motion.div>
              )}
              <div />
            </div>

            {/* Scroll to latest pill */}
            <AnimatePresence>
              {!atBottom && messages.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                  style={{ display: "flex", justifyContent: "center", padding: "0.5rem 0", flexShrink: 0 }}
                >
                  <motion.button
                    onClick={scrollToBottom}
                    whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                    style={{
                      padding: "0.55rem 1.4rem", borderRadius: "999px",
                      background: isDark ? "rgba(157,170,242,0.18)" : "rgba(157,170,242,0.2)",
                      border: `1px solid ${borderCol}`,
                      color: isDark ? "var(--lightblue)" : "var(--darkblue)",
                      fontSize: "1.2rem", fontWeight: 600, cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "0.4rem",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <FiChevronDown size={13} /> Scroll to latest
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ─── Input ─── */}
            <div style={{
              flexShrink: 0, background: inputBg,
              borderTop: `1.5px solid ${borderCol}`,
              padding: isMobile ? "1.2rem 1.4rem" : "1.4rem 2rem",
              display: "flex", gap: "1rem", alignItems: "center",
              paddingBottom: isMobile ? "calc(1.2rem + env(safe-area-inset-bottom, 0px))" : "1.4rem",
            }}>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && send(input)}
                placeholder="Ask something about Aryan..."
                style={{
                  flex: 1,
                  background: isDark ? "rgba(157,170,242,0.07)" : "#f5f6ff",
                  border: `1.5px solid ${isDark ? "rgba(157,170,242,0.18)" : "rgba(157,170,242,0.3)"}`,
                  borderRadius: "12px",
                  padding: isMobile ? "1.1rem 1.4rem" : "1.3rem 1.6rem",
                  fontSize: isMobile ? "1.4rem" : "1.4rem",
                  color: isDark ? "#f0eeff" : "#1a1a2e",
                  outline: "none",
                  transition: "border-color 0.18s",
                  minWidth: 0,
                }}
                onFocus={e => (e.currentTarget.style.borderColor = "var(--orange)")}
                onBlur={e => (e.currentTarget.style.borderColor = isDark ? "rgba(157,170,242,0.18)" : "rgba(157,170,242,0.3)")}
              />
              <motion.button
                onClick={() => send(input)}
                disabled={!input.trim() || loading}
                whileHover={input.trim() ? { scale: 1.06 } : {}}
                whileTap={input.trim() ? { scale: 0.94 } : {}}
                style={{
                  width: isMobile ? "4.4rem" : "4.8rem",
                  height: isMobile ? "4.4rem" : "4.8rem",
                  borderRadius: "12px",
                  background: input.trim()
                    ? "linear-gradient(135deg, var(--orange) 0%, #ff8c5a 100%)"
                    : isDark ? "rgba(157,170,242,0.1)" : "rgba(157,170,242,0.14)",
                  border: "none",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: input.trim() ? "pointer" : "not-allowed",
                  opacity: !input.trim() || loading ? 0.45 : 1,
                  boxShadow: input.trim() ? "0 5px 18px rgba(255,106,61,0.36)" : "none",
                  color: input.trim() ? "white" : isDark ? "rgba(157,170,242,0.4)" : "rgba(26,34,56,0.3)",
                  transition: "all 0.2s",
                  flexShrink: 0,
                }}
              >
                <FiSend size={isMobile ? 17 : 18} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
