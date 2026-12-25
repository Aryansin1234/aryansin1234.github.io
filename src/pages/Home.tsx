import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layout from "../layout/layout";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import About from "../components/About";
import Approach from "../components/Approach";
import Work from "../components/Work";
import Experience from "../components/Experience";
import Stack from "../components/Stack";
import Certifications from "../components/Certifications";
import Voices from "../components/Voices";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";
import { CHAT_ENABLED } from "../lib/flags";
import { ScrollTrigger, useSmoothScroll } from "../lib/smooth";
import { onIntroDone } from "../lib/intro";

const Home: React.FC = () => {
  const { hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    return () => window.removeEventListener("load", refresh);
  }, []);

  useEffect(() => {
    if (!hash) return;
    let id = 0;
    const stop = onIntroDone(() => {
      id = window.setTimeout(() => scrollTo(hash, { offset: -20 }), 480);
    });
    return () => {
      stop();
      window.clearTimeout(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash]);

  return (
    <Layout>
      <Hero />
      <main>
        <Marquee />
        <About />
        <Approach />
        <Work />
        <Experience />
        <Stack />
        <Certifications />
        <Voices />
        <Contact />
      </main>
      <Footer />
      {CHAT_ENABLED && <ChatWidget />}
    </Layout>
  );
};

export default Home;
