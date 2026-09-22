import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import CommandPalette from "./components/CommandPalette";
import Preloader from "./components/preloader/Preloader";
import ActiveSectionContextProvider from "./context/active-section-context";
import ThemeContextProvider from "./context/theme-context";
import LanguageContextProvider from "./context/language-context";
import RegionContextProvider from "./context/region-context";

function App() {
  return (
    <>
      <BrowserRouter>
        <ThemeContextProvider>
          <RegionContextProvider>
            <LanguageContextProvider>
              <ActiveSectionContextProvider>
                <Preloader />
                <CommandPalette />
                <Routes>
                  <Route path="/" element={<Home />}></Route>
                  <Route path="/imprint" element={<Home />}></Route>
                  <Route path="/privacy" element={<Home />}></Route>
                  <Route path="/projects/:slug" element={<CaseStudy />}></Route>
                </Routes>
              </ActiveSectionContextProvider>
            </LanguageContextProvider>
          </RegionContextProvider>
        </ThemeContextProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
