import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiBriefcase, FiCheck, FiCopy, FiSend, FiRotateCcw } from "react-icons/fi";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { contactData, sideBarLeftSocials, sideBarRightMail, toastMessages } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useTheme } from "../context/theme-context";
import { SectionHead, SplitWords, useReveal } from "./ui/primitives";

const EMAILJS_URL = "https://api.emailjs.com/api/v1.0/email/send";
const MAX_MESSAGE = 1200;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const TOPICS = [
  { id: "hire", en: "Hiring · Full-time role", de: "Recruiting · Festanstellung", ja: "採用 · 正社員" },
  { id: "agent", en: "Build an agent", de: "Einen Agenten bauen", ja: "エージェント開発" },
  { id: "platform", en: "Platform & infra", de: "Plattform & Infra", ja: "基盤 & インフラ" },
  { id: "hi", en: "Just saying hi", de: "Einfach Hallo", ja: "ご挨拶" },
] as const;

type Field = "user_name" | "user_email" | "subject" | "message";

function burst(x: number, y: number) {
  const colors = [
    "var(--accent)",
    "color-mix(in srgb, var(--accent) 55%, #fff)",
    "var(--fg)",
    "var(--accent-deep)",
  ];
  for (let i = 0; i < 34; i++) {
    const el = document.createElement("div");
    const angle = Math.random() * Math.PI * 2;
    const dist = 70 + Math.random() * 170;
    const size = 4 + Math.random() * 7;
    el.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${
      colors[i % colors.length]
    };border-radius:${i % 3 ? "50%" : "1px"};pointer-events:none;z-index:99999;transform:translate(-50%,-50%);transition:transform 1s cubic-bezier(.16,1,.3,1),opacity 1s ease-out;`;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist + 40}px) rotate(${Math.random() * 540}deg)`;
      el.style.opacity = "0";
    });
    window.setTimeout(() => el.remove(), 1050);
  }
}

function useIst() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 15000);
    return () => window.clearInterval(id);
  }, []);
  const hour = Number(time.slice(0, 2));
  return { time, awake: hour >= 9 && hour < 23 };
}

const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const { theme } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const { time, awake } = useIst();
  useReveal(ref, [language]);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";
  const autoReplyTemplateId = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID || "";

  const [form, setForm] = useState<Record<Field, string>>({ user_name: "", user_email: "", subject: "", message: "" });
  const [topic, setTopic] = useState<string | null>(null);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [copied, setCopied] = useState(false);

  const errors: Partial<Record<Field, string>> = {
    user_name: form.user_name.trim().length < 2 ? t(contactData.inputfields[0].validation) : undefined,
    user_email: !EMAIL_RE.test(form.user_email.trim()) ? t(contactData.inputfields[1].validation) : undefined,
    subject: form.subject.trim().length < 3 ? t(contactData.inputfields[2].validation) : undefined,
    message: form.message.trim().length < 10 ? t(contactData.textarea.validation) : undefined,
  };
  const showError = (f: Field) => touched[f] && errors[f];

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: k === "message" ? e.target.value.slice(0, MAX_MESSAGE) : e.target.value }));
  const blur = (k: Field) => () => setTouched((x) => ({ ...x, [k]: true }));

  const pickTopic = (id: string) => {
    const tp = TOPICS.find((x) => x.id === id)!;
    setTopic(id);
    setForm((f) => ({ ...f, subject: t(tp) }));
  };

  const send = (template: string, params: Record<string, string>) =>
    fetch(EMAILJS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service_id: serviceId, template_id: template, user_id: publicKey, template_params: params }),
    });

  const onSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setTouched({ user_name: true, user_email: true, subject: true, message: true });
    if (Object.values(errors).some(Boolean)) return;
    if (!consent) {
      toast.error(t({ en: "Please accept the privacy note.", de: "Bitte Datenschutzhinweis bestätigen.", ja: "プライバシーに同意してください。" }));
      return;
    }
    if (!serviceId || !templateId || !publicKey) {
      toast.error("Email service configuration is incomplete.");
      return;
    }
    const { user_name: name, user_email: email, subject, message } = form;
    setStatus("sending");
    try {
      const res = await send(templateId, {
        from_name: name,
        from_email: email,
        to_email: contactEmail,
        subject,
        message,
        name,
        email,
        user_name: name,
        user_email: email,
      });
      if (!res.ok) throw new Error(await res.text());
      const r = submitRef.current?.getBoundingClientRect();
      if (r) burst(r.left + r.width / 2, r.top + r.height / 2);
      setStatus("sent");
      if (autoReplyTemplateId) {
        window.setTimeout(() => {
          send(autoReplyTemplateId, {
            from_email: contactEmail,
            from_name: name,
            to_email: email,
            reply_to: contactEmail,
            subject,
            message: `Thank you for reaching out about "${subject}". I will get back to you as soon as possible.`,
            email,
            user_email: email,
          }).catch(() => {});
        }, 1000);
      }
    } catch (err) {
      console.error("Failed to send email:", err);
      toast.error(t(toastMessages.failedEmailSent));
      setStatus("idle");
    }
  };

  const reset = () => {
    setForm({ user_name: "", user_email: "", subject: "", message: "" });
    setTopic(null);
    setTouched({});
    setConsent(false);
    setStatus("idle");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(sideBarRightMail.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = sideBarRightMail.link;
    }
  };

  const fieldClass = (f: Field) => `field ${showError(f) ? "is-error" : ""} ${touched[f] && !errors[f] ? "is-valid" : ""}`;

  return (
    <section id="contact" ref={ref} className="section contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap">
        <SectionHead
          index="08"
          label={t(contactData.title)}
          title={t({ en: "Got a problem worth *deploying* for?", de: "Ein Problem, für das sich *Deployen* lohnt?", ja: "*デプロイ*する価値のある課題、ありますか？" })}
        />

        <div className="contact-grid">
          {/* Left: direct lines */}
          <div className="contact-side">
            <p className="contact-big" data-split>
              <SplitWords text={t({ en: "Let's build the *real* thing.", de: "Lass uns das *Echte* bauen.", ja: "*本物*をつくろう。" })} />
            </p>

            <div className="cmail" data-reveal>
              <span className="mono cmail-label">{t({ en: "Write directly", de: "Direkt schreiben", ja: "直接メール" })}</span>
              <div className="cmail-row">
                <a href={sideBarRightMail.link} className="cmail-link" data-cursor={t({ en: "Write", de: "Schreiben", ja: "書く" })}>
                  {sideBarRightMail.text}
                </a>
                <button className={`cmail-copy ${copied ? "is-done" : ""}`} onClick={copyEmail} aria-label="Copy email">
                  {copied ? <FiCheck /> : <FiCopy />}
                  <span className="mono">{copied ? t({ en: "Copied", de: "Kopiert", ja: "コピー済" }) : t({ en: "Copy", de: "Kopieren", ja: "コピー" })}</span>
                </button>
              </div>
            </div>

            <div className="cstatus" data-reveal>
              <div className="cstatus-cell">
                <span className="mono cstatus-k">{t({ en: "Local time", de: "Ortszeit", ja: "現地時間" })}</span>
                <span className="cstatus-v">
                  <span className={`cstatus-dot ${awake ? "is-on" : ""}`} /> {time} <small>IST</small>
                </span>
              </div>
              <div className="cstatus-cell">
                <span className="mono cstatus-k">{t({ en: "Replies", de: "Antwort", ja: "返信" })}</span>
                <span className="cstatus-v">
                  &lt; 24h <small>{awake ? t({ en: "awake now", de: "gerade wach", ja: "対応中" }) : t({ en: "asleep", de: "schläft", ja: "就寝中" })}</small>
                </span>
              </div>
              <div className="cstatus-cell">
                <span className="mono cstatus-k">{t({ en: "Open to", de: "Offen für", ja: "募集" })}</span>
                <span className="cstatus-v">New roles · 2026</span>
              </div>
            </div>

            <ul className="csocials" data-reveal>
              {sideBarLeftSocials.map((s, i) => (
                <li key={s.link}>
                  <a href={s.link} target="_blank" rel="noreferrer" className="csocial">
                    <span className="mono csocial-idx">0{i + 1}</span>
                    <span className="csocial-name">{s.altimgname}</span>
                    <FiArrowUpRight className="csocial-arrow" />
                  </a>
                </li>
              ))}
            </ul>

            <Link to="/hire" className="chire" data-reveal>
              <span className="chire-ico">
                <FiBriefcase />
              </span>
              <span className="chire-text">
                <strong>{t({ en: "Hiring? Get the one-page pack", de: "Recruiting? Zum One-Pager", ja: "採用担当の方へ：1枚資料" })}</strong>
                <span>
                  {t({
                    en: "Experience, top projects, skills and contact on one printable page.",
                    de: "Erfahrung, Top-Projekte, Skills und Kontakt auf einer druckbaren Seite.",
                    ja: "経験・主要プロジェクト・スキル・連絡先を印刷できる1枚に。",
                  })}
                </span>
              </span>
              <FiArrowUpRight className="chire-arrow" />
            </Link>
          </div>

          {/* Right: brief builder */}
          <div className="cform-wrap" data-reveal>
            <AnimatePresence mode="wait" initial={false}>
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  className="cform cform-done"
                  initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="cdone-badge">
                    <FiCheck />
                  </span>
                  <h3>{t({ en: "Message deployed.", de: "Nachricht deployed.", ja: "メッセージを送信しました。" })}</h3>
                  <p>{t(toastMessages.successEmailSent).replace(/^🦄\s*/, "")}</p>
                  <div className="cdone-log mono">
                    <span>$ mail send --to aryan</span>
                    <span className="is-ok">→ 200 OK · {t({ en: "reply within 24h", de: "Antwort in 24h", ja: "24時間以内に返信" })}</span>
                  </div>
                  <button className="btn btn-ghost" onClick={reset}>
                    <FiRotateCcw />
                    <span>{t({ en: "Send another", de: "Noch eine senden", ja: "もう一通送る" })}</span>
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="cform"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="cform-head">
                    <span className="mono">{t({ en: "Project brief", de: "Projekt-Brief", ja: "プロジェクト概要" })}</span>
                    <span className="mono cform-step">
                      {Object.values(form).filter((v) => v.trim()).length}/4
                    </span>
                  </div>

                  <fieldset className="ctopics">
                    <legend className="cform-q">{t({ en: "What brings you here?", de: "Worum geht's?", ja: "ご用件は？" })}</legend>
                    <div className="ctopics-list">
                      {TOPICS.map((tp) => (
                        <button
                          type="button"
                          key={tp.id}
                          className={`ctopic ${topic === tp.id ? "is-on" : ""}`}
                          onClick={() => pickTopic(tp.id)}
                          aria-pressed={topic === tp.id}
                        >
                          <span className="ctopic-check">
                            <FiCheck />
                          </span>
                          {t(tp)}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="field-row">
                    {(["user_name", "user_email"] as const).map((name, i) => {
                      const f = contactData.inputfields[i];
                      return (
                        <label className={fieldClass(name)} key={name}>
                          <input
                            name={name}
                            type={f.type}
                            placeholder=" "
                            value={form[name]}
                            onChange={set(name)}
                            onBlur={blur(name)}
                            autoComplete={f.type === "email" ? "email" : "name"}
                            aria-invalid={!!showError(name)}
                          />
                          <span className="field-label">{t(f.placeholder)}</span>
                          <span className="field-err mono">{showError(name)}</span>
                        </label>
                      );
                    })}
                  </div>
                  <label className={fieldClass("subject")}>
                    <input name="subject" type="text" placeholder=" " value={form.subject} onChange={set("subject")} onBlur={blur("subject")} />
                    <span className="field-label">{t(contactData.inputfields[2].placeholder)}</span>
                    <span className="field-err mono">{showError("subject")}</span>
                  </label>
                  <label className={fieldClass("message")}>
                    <textarea name="message" rows={5} placeholder=" " value={form.message} onChange={set("message")} onBlur={blur("message")} />
                    <span className="field-label">{t(contactData.textarea.placeholder)}</span>
                    <span className="field-err mono">{showError("message")}</span>
                    <span className="field-count mono">
                      {form.message.length}/{MAX_MESSAGE}
                    </span>
                  </label>

                  <label className="consent">
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                    <span className="consent-box">
                      <FiCheck />
                    </span>
                    <span className="consent-text">{t(contactData.privacyOptIn.checkbox)}</span>
                  </label>

                  <button
                    ref={submitRef}
                    type="submit"
                    className={`csend ${status === "sending" ? "is-sending" : ""}`}
                    data-magnetic="0.15"
                    disabled={status === "sending"}
                  >
                    <span className="csend-fill" aria-hidden="true" />
                    <span className="csend-text">
                      {status === "sending" ? t({ en: "Deploying…", de: "Wird gesendet…", ja: "送信中…" }) : t({ en: "Send the brief", de: "Brief senden", ja: "送信する" })}
                    </span>
                    <span className="csend-icon">
                      <FiSend />
                    </span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <ToastContainer position="bottom-left" theme={theme === "dark" ? "dark" : "light"} autoClose={4000} hideProgressBar />
    </section>
  );
};

export default Contact;
