import { useLayoutEffect, useRef } from "react";
import { HashRouter, Route, Routes, useLocation, useParams } from "react-router-dom";
import { useLanguage } from "./Context/LanguageContext";
import Navbar from "./components/Navbar";
import Hero from "./Sections/Hero";
import Projects from "./Sections/Projects";
import Resume from "./Sections/Resume";
import About from "./Sections/About";
import Contact from "./Sections/Contact";

function Portfolio() {
    const { language, copy } = useLanguage();
    const { section = "hero" } = useParams();
    const location = useLocation();
    const previous = useRef<{ language: string; fromGallery: boolean }>();

    useLayoutEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
        document.title = copy.title;

        // A gallery visit should restore the same card, even in a filtered list.
        const last = previous.current;
        const fromGallery = Boolean(location.state?.fromGallery);
        previous.current = { language, fromGallery };
        if (last && (last.fromGallery || fromGallery)) return;

        const target = document.getElementById(section) ?? document.getElementById("hero");
        const smooth = last?.language === language && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target?.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
        if (last) target?.focus({ preventScroll: true });
    }, [location, section, language, copy.title]);

    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Projects />
                <Resume />
                <About />
                <Contact />
            </main>
        </>
    );
}

export default function App() {
    return (
        <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
                <Route path="/:lang?/:section?/:projectId?" element={<Portfolio />} />
            </Routes>
        </HashRouter>
    );
}
