import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiCommand, FiMoon, FiSun, FiArrowUpRight } from "react-icons/fi";
import { navLinks, sideBarLeftSocials, sideBarRightMail } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useTheme } from "../context/theme-context";
import { gsap, useSmoothScroll } from "../lib/smooth";
import { scrambleText } from "../lib/scramble";

const NAV_ITEMS = navLinks.filter((l) => l.nav);
const RING = 2 * Math.PI * 21;
const SPRING = { type: "spring", stiffness: 380, damping: 34, mass: 0.9 } as const;

function useIstClock() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/*
 * The "island": one capsule that morphs with the page.
 * - At the top it opens into the full link bar with side controls.
 * - Once you scroll it shrinks to the logo, a progress ring and the current chapter;
 *   hovering it springs back open.
 * - The menu button pours a full-screen index out of the island.
 */
const NavBar: React.FC = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { scrollTo, lenis } = useSmoothScroll();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === "/" || pathname === "/imprint" || pathname === "/privacy";
  const time = useIstClock();

  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hoverLink, setHoverLink] = useState<string | null>(null);
  const [active, setActive] = useState<string>("#home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [narrow, setNarrow] = useState(() => window.innerWidth < 1024);
  const ringRef = useRef<SVGCircleElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<ReturnType<typeof gsap.timeline> | null>(null);

  const compact = narrow || menuOpen || (scrolled && !hovered);

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 1024);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* Scroll state + progress ring */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 64);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, y / max) : 0;
        if (ringRef.current) ringRef.current.style.strokeDashoffset = String(RING * (1 - p));
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Current chapter: the last section whose top has crossed the middle of the viewport */
  useEffect(() => {
    if (!isHome) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let current = navLinks[0].hash as string;
      for (const link of navLinks) {
        const el = document.querySelector(link.hash);
        if (el && el.getBoundingClientRect().top <= mid) current = link.hash;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  /* Full-screen index */
  useLayoutEffect(() => {
    if (!overlayRef.current) return;
    const ctx = gsap.context(() => {
      menuTl.current = gsap
        .timeline({ paused: true })
        .set(overlayRef.current, { visibility: "visible" })
        .fromTo(
          overlayRef.current,
          { clipPath: "circle(0% at 50% 4rem)" },
          { clipPath: "circle(150% at 50% 4rem)", duration: 1, ease: "expo.inOut" },
        )
        // explicit fromTo: StrictMode re-runs this effect, and a plain .from() would capture the hidden state as its target
        .fromTo(
          ".menu-link-inner",
          { yPercent: 115, rotate: 3 },
          { yPercent: 0, rotate: 0, duration: 0.8, stagger: 0.045, ease: "expo.out" },
          "-=0.45",
        )
        .fromTo(".menu-aside > *", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" }, "-=0.6");
    }, overlayRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!menuTl.current) return;
    if (menuOpen) {
      menuTl.current.timeScale(1).play();
      lenis?.stop();
    } else {
      menuTl.current.timeScale(1.7).reverse();
      lenis?.start();
    }
  }, [menuOpen, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (hash: string) => {
    const wasOpen = menuOpen;
    setMenuOpen(false);
    if (isHome) {
      setActive(hash);
      window.setTimeout(() => scrollTo(hash, { offset: hash === "#home" ? 0 : -20 }), wasOpen ? 500 : 0);
    } else {
      navigate(`/${hash}`);
    }
  };

  const themeFrom = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  const openPalette = () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true, ctrlKey: true }));
  };

  // on a case study page the island reads "Work", the chapter you came from
  const activeIdx = Math.max(0, navLinks.findIndex((l) => l.hash === (isHome ? active : "#work")));
  const activeLink = navLinks[activeIdx];
  const highlight = hoverLink ?? (NAV_ITEMS.some((l) => l.hash === active) ? active : null);

  return (
    <>
      <header className={`site-nav ${compact ? "is-compact" : ""} ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
        <div className="nav-side nav-side--left">
          <button
            className="nav-logo"
            onClick={() => go("#home")}
            onMouseEnter={() => nameRef.current && scrambleText(nameRef.current, "Aryan Singh", 520)}
            aria-label="Back to top"
          >
            <span className="nav-name" ref={nameRef}>
              Aryan Singh
            </span>
            <span className="nav-role mono">Agentic AI & Cloud Engineer</span>
          </button>
        </div>

        <motion.nav
          layout
          transition={SPRING}
          className="island"
          aria-label="Primary"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            setHoverLink(null);
          }}
          style={{ borderRadius: 999 }}
        >
          <motion.button layout="position" transition={SPRING} className="island-mark" onClick={() => go("#home")} aria-label="Home">
            <svg viewBox="0 0 48 48" className="island-ring" aria-hidden="true">
              <circle cx="24" cy="24" r="21" className="island-ring-track" />
              <circle ref={ringRef} cx="24" cy="24" r="21" className="island-ring-fill" style={{ strokeDasharray: RING, strokeDashoffset: RING }} />
            </svg>
            <span>AS</span>
          </motion.button>

          <AnimatePresence mode="popLayout" initial={false}>
            {compact ? (
              <motion.button
                key="chapter"
                className="island-chapter"
                onClick={() => setMenuOpen(true)}
                initial={{ opacity: 0, filter: "blur(6px)", y: 6 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                exit={{ opacity: 0, filter: "blur(6px)", y: -6 }}
                transition={{ duration: 0.35 }}
              >
                <span className="mono island-chapter-idx">{String(activeIdx).padStart(2, "0")}</span>
                <span className="island-chapter-name" key={active}>
                  {t(activeLink)}
                </span>
              </motion.button>
            ) : (
              <motion.ul
                key="links"
                className="island-links"
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(6px)" }}
                transition={{ duration: 0.35 }}
              >
                {NAV_ITEMS.map((link) => (
                  <li key={link.hash}>
                    <button
                      className={`island-link ${active === link.hash ? "is-active" : ""} ${highlight === link.hash ? "is-hl" : ""}`}
                      onMouseEnter={() => setHoverLink(link.hash)}
                      onClick={() => go(link.hash)}
                    >
                      {highlight === link.hash && <motion.span layoutId="island-hl" className="island-hl" transition={SPRING} />}
                      <span className="island-link-text">{t(link)}</span>
                      {active === link.hash && <span className="island-dot" />}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          {/* shown in the island when the side controls aren't (phones, compact island) */}
          <motion.button
            layout="position"
            transition={SPRING}
            className="island-theme"
            onClick={themeFrom}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </motion.button>

          <motion.button
            layout="position"
            transition={SPRING}
            className="island-menu"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="island-menu-lines">
              <i />
              <i />
            </span>
            <span className="island-menu-label mono">{menuOpen ? "Close" : "Menu"}</span>
          </motion.button>
        </motion.nav>

        <div className="nav-side nav-side--right">
          <span className="nav-time mono">
            <span className="status-dot" /> BLR {time}
          </span>
          <button className="nav-icon nav-kbd" onClick={openPalette} aria-label="Open command palette">
            <FiCommand /> <span>K</span>
          </button>
          <button className="nav-icon" onClick={toggleLanguage} aria-label="Switch language">
            <span className="mono">{language}</span>
          </button>
          <button className="nav-icon" onClick={themeFrom} aria-label="Toggle theme">
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <button className="nav-cta" data-magnetic="0.25" onClick={() => go("#contact")}>
            <span className="nav-cta-text">{t({ en: "Let's talk", de: "Let's talk", ja: "相談する" })}</span>
            <span className="nav-cta-icon">
              <FiArrowUpRight />
            </span>
          </button>
        </div>
      </header>

      <div ref={overlayRef} className="menu-overlay" style={{ visibility: "hidden" }} aria-hidden={!menuOpen}>
        <div className="menu-grid wrap">
          <ul className="menu-links">
            {navLinks.map((link, i) => (
              <li key={link.hash}>
                <button className={`menu-link ${active === link.hash ? "is-active" : ""}`} onClick={() => go(link.hash)}>
                  <span className="menu-link-inner">
                    <span className="menu-index mono">{String(i).padStart(2, "0")}</span>
                    <span className="menu-label">{t(link)}</span>
                    <FiArrowUpRight className="menu-arrow" />
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <aside className="menu-aside">
            <div className="menu-card">
              <span className="mono menu-card-kicker">
                <span className="status-dot" /> {t({ en: "Now", de: "Jetzt", ja: "現在" })}
              </span>
              <p>
                {t({
                  en: "STAR Scholar at SAP Labs India, AI Learning Enablement. Open to new roles in 2026.",
                  de: "STAR Scholar bei SAP Labs India, AI Learning Enablement. Offen für neue Rollen 2026.",
                  ja: "SAP Labs India STARスカラー（AIラーニング推進）。2026年の新しい機会を募集中。",
                })}
              </p>
              <a className="menu-mail" href={sideBarRightMail.link}>
                {sideBarRightMail.text}
              </a>
              <button
                className="menu-hire"
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/hire");
                }}
              >
                <span>{t({ en: "Hiring? Get the one-page pack", de: "Recruiting? Zum One-Pager", ja: "採用担当の方へ：1枚資料" })}</span>
                <FiArrowUpRight />
              </button>
            </div>
            <ul className="menu-socials">
              {sideBarLeftSocials.map((s) => (
                <li key={s.link}>
                  <a href={s.link} target="_blank" rel="noreferrer" className="link-row">
                    <span className="mono">{s.altimgname}</span>
                    <FiArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
            <div className="menu-toggles">
              <span className="mono">BLR {time} IST</span>
              <button className="nav-icon" onClick={toggleLanguage} aria-label="Switch language">
                <span className="mono">{language}</span>
              </button>
              <button className="nav-icon" onClick={themeFrom} aria-label="Toggle theme">
                {theme === "dark" ? <FiSun /> : <FiMoon />}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default NavBar;
