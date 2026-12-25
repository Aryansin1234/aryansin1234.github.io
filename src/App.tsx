import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import CommandPalette from "./components/CommandPalette";
import PaletteSwitcher from "./components/PaletteSwitcher";
import Preloader from "./components/preloader/Preloader";
import ActiveSectionContextProvider from "./context/active-section-context";
import ThemeContextProvider from "./context/theme-context";
import LanguageContextProvider from "./context/language-context";
import SmoothScrollProvider from "./lib/smooth";
import RouteEffects from "./lib/RouteEffects";

function App() {
  return (
    <BrowserRouter>
      <ThemeContextProvider>
        <LanguageContextProvider>
          <ActiveSectionContextProvider>
            <SmoothScrollProvider>
              <RouteEffects />
              <Preloader />
              <CommandPalette />
              <PaletteSwitcher />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/imprint" element={<Home />} />
                <Route path="/privacy" element={<Home />} />
                <Route path="/projects/:slug" element={<CaseStudy />} />
              </Routes>
            </SmoothScrollProvider>
          </ActiveSectionContextProvider>
        </LanguageContextProvider>
      </ThemeContextProvider>
    </BrowserRouter>
  );
}

export default App;
