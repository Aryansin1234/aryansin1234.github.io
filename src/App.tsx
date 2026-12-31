import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import Hire from "./pages/Hire";
import NotFound from "./pages/NotFound";
import CommandPalette from "./components/CommandPalette";
import Preloader from "./components/preloader/Preloader";
import ActiveSectionContextProvider from "./context/active-section-context";
import ThemeContextProvider from "./context/theme-context";
import LanguageContextProvider from "./context/language-context";
import SmoothScrollProvider from "./lib/smooth";
import RouteEffects from "./lib/RouteEffects";
import { markIntroDone } from "./lib/intro";

// recruiters opening the hiring pack link should see it straight away, without the intro
const SKIP_INTRO = /^\/hire\/?$/.test(window.location.pathname);
if (SKIP_INTRO) markIntroDone();

function App() {
  return (
    <BrowserRouter>
      <ThemeContextProvider>
        <LanguageContextProvider>
          <ActiveSectionContextProvider>
            <SmoothScrollProvider>
              <RouteEffects />
              {!SKIP_INTRO && <Preloader />}
              <CommandPalette />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/imprint" element={<Home />} />
                <Route path="/privacy" element={<Home />} />
                <Route path="/projects/:slug" element={<CaseStudy />} />
                <Route path="/hire" element={<Hire />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </SmoothScrollProvider>
          </ActiveSectionContextProvider>
        </LanguageContextProvider>
      </ThemeContextProvider>
    </BrowserRouter>
  );
}

export default App;
