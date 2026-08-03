import React, { lazy, Suspense } from "react";
import Layout from "../layout/layout";
import Footer from "../components/Footer";
import ThemeSwitch from "../components/theme-switch";
import ChatWidget from "../components/ChatWidget";
import { useTheme } from "../context/theme-context";
import { ScrollProgress } from "../components/ScrollProgress";
import Divider from "../components/Divider";
import ProjectSlider from "../components/ProjectSlider";
import Experience from "../components/Experience";
import Feedback from "../components/Feedback";
import Certifications from "../components/Certifications";

const LazyBannerQuote   = lazy(() => import("../components/BannerQuote"));
const LazySiteBarLeft   = lazy(() => import("../components/SiteBarLeft"));
const LazyTechStack     = lazy(() => import("../components/TechStack"));
const LazyAboutMe       = lazy(() => import("../components/AboutMe"));
const LazyContact       = lazy(() => import("../components/Contact"));
const LazyHeaderIntro   = lazy(() => import("../components/HeaderIntro"));
const LazyRadialGradient= lazy(() => import("../components/RadialGradient"));

const Home: React.FC = () => {
  const { theme } = useTheme();

  return (
    <>
      <Layout>
        {/* Global RadialGradient that covers the entire page */}
        <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none">
          <Suspense fallback={<div></div>}>
            <LazyRadialGradient
              opacity={theme === "light" ? "opacity-30" : "opacity-40"}
              scale="scale-y-100"
              position="top-0"
              overflow="overflow-hidden"
            />
          </Suspense>
        </div>

<ThemeSwitch />
        <header className="h-screen max-lg:h-auto max-lg:min-h-screen">
          <ScrollProgress
            position={"left"}
            color={"orange"}
            height={10}
            smoothness={true}
          />
          <Suspense fallback={<div>Loading...</div>}>
            <LazySiteBarLeft />
            <LazyHeaderIntro />
          </Suspense>
        </header>
        <main className="relative overflow-x-clip lg:pb-0" style={{ paddingBottom: "calc(5rem + env(safe-area-inset-bottom))" }}>
          {/* Single RadialGradient for the entire main section */}
          <Suspense fallback={<div>Loading...</div>}>
            <LazyBannerQuote
              style={"withBG"}
              quoteIndex={0}
              containerType="quote"
            />
              <Divider
                thickness="0.25rem"
                direction="outer-right-to-inner-left"
                color="lightblue"
                height="small"
                dividerStyle="solid"
              />

            <LazyTechStack />
            <Divider
              thickness="0.25rem"
              direction="inner-right-to-middle"
              color="lightblue"
              height="middle"
              dividerStyle="solid"
            />

            <LazyBannerQuote
              style={"noBG"}
              quoteIndex={1}
              containerType="statement"
            />
            <Divider
              thickness="0.25rem"
              direction="middle"
              color="lightblue"
              height="extraLarge"
              dividerStyle="solid"
            />
            <ProjectSlider />
            <div className="relative overflow-hidden">
            <LazyRadialGradient
                opacity={theme === "light" ? "opacity-30" : "opacity-30"}
                scale="scale-y-100"
                position="-top-24"
              />
              <Divider
                thickness="0.25rem"
                direction="middle-to-inner-left"
                color="lightblue"
                height="small"
                dividerStyle="solid"
              />

              <LazyAboutMe />
              <Divider
                thickness="0.25rem"
                direction="middle-to-inner-left"
                color="lightblue"
                height="small"
                dividerStyle="solid"
              />
              <Experience/>
              <Divider
                thickness="0.25rem"
                direction="middle-to-inner-left"
                color="lightblue"
                height="small"
                dividerStyle="solid"
              />
              <Certifications />
              <Divider
                thickness="0.25rem"
                direction="middle-to-inner-left"
                color="lightblue"
                height="small"
                dividerStyle="solid"
              />

              <Feedback />
              <Divider
                thickness="0.25rem"
                direction="middle"
                color="lightblue"
                height="middle"
                dividerStyle="solid"
              />

              <LazyContact />
            </div>
          </Suspense>
        </main>
        <Footer />
        <ChatWidget />
      </Layout>
    </>
  );
};

export default Home;