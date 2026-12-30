import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";
import { useLanguage } from "../Context/LanguageContext";
import resume from "../Assets/Credentials/Resume/Shareef's Resume.pdf";

export default function Navbar() {
    const { language, copy } = useLanguage();
    const location = useLocation();
    const [isOpen, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const menuButton = useRef<HTMLButtonElement>(null);
    const alternate = language === "en" ? "ar" : "en";

    useEffect(() => {
        setOpen(false);
    }, [location.key]);

    useEffect(() => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
        function updateSection() {
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
            const current = sections.find(section => section.getBoundingClientRect().bottom > 120);
            setActiveSection(atBottom ? "contact" : current?.id ?? "hero");
        }
        updateSection();
        window.addEventListener("scroll", updateSection, { passive: true });
        window.addEventListener("resize", updateSection);
        return () => {
            window.removeEventListener("scroll", updateSection);
            window.removeEventListener("resize", updateSection);
        };
    }, []);

    const languagePath = activeSection && activeSection !== "hero"
        ? `/${alternate}/${activeSection}`
        : `/${alternate}`;

    return (
        <header className="masthead"
            onKeyDown={event => {
                if (event.key === "Escape" && isOpen) {
                    setOpen(false);
                    menuButton.current?.focus();
                }
            }}
            onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
        >
            <Link className="skip" to={`/${language}`}>{copy.skip}</Link>
            <div className="container bar">
                <Link className="brand" to={`/${language}`}>
                    <img src="/mark.svg" alt="" width="34" height="34" />
                    {copy.name}
                </Link>
                <div className="utilities">
                    <Link className="language" lang={alternate} to={languagePath}>
                        <Globe size={17} />
                        {alternate === "ar" ? "العربية" : "English"}
                    </Link>
                    <a href={resume} target="_blank" rel="noopener noreferrer" className="button resume-link">
                        {copy.resume} <ArrowUpRight size={17} />
                    </a>
                    <button type="button" ref={menuButton} className="menu-button icon-button"
                        aria-controls="navigation" aria-expanded={isOpen}
                        aria-label={isOpen ? copy.close : copy.menu} onClick={() => setOpen(!isOpen)}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
                <nav id="navigation" aria-label={copy.menu} className={isOpen ? "open" : ""}>
                    {Object.entries(copy.nav).map(([id, label]) => (
                        <Link key={id} to={`/${language}/${id}`}
                            aria-current={activeSection === id ? "location" : undefined}>{label}</Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}
