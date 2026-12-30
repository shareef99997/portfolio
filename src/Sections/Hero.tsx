import { useEffect, useState } from "react";
import { ArrowDown, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../Context/LanguageContext";
import { socialLinks } from "../Data/SocialLinksData";
import skyline from "../Assets/Images/riyadh.webp";

const clock = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Riyadh", hour: "2-digit", minute: "2-digit",
});

function RiyadhTime() {
    const [time, setTime] = useState(() => clock.format(new Date()));
    useEffect(() => {
        const timer = window.setInterval(() => setTime(clock.format(new Date())), 10000);
        return () => window.clearInterval(timer);
    }, []);
    return <time dir="ltr">{time}</time>;
}

export default function Hero() {
    const { language, copy } = useLanguage();
    return (
        <section id="hero" className="hero" tabIndex={-1}>
            <div className="container hero-grid">
                <div className="intro">
                    <div className="location mono">
                        <MapPin size={16} /> {copy.location} <RiyadhTime />
                    </div>
                    <h1>
                        {language === "en" ? (
                            <>Business<br />Intelligence<br /><em>Analyst.</em></>
                        ) : (
                            <>محلّل<br /><em>ذكاء أعمال.</em></>
                        )}
                    </h1>
                    <p>{copy.intro}</p>
                    <div className="hero-actions">
                        <Link to={`/${language}/work`} className="button primary">
                            {copy.viewWork} <ArrowDown size={18} />
                        </Link>
                        <div className="social-icons">
                            {socialLinks.slice(0, 2).map(link => (
                                <a key={link.label} className="icon-button" href={link.href}
                                    aria-label={link.label} title={link.label} target="_blank" rel="noopener noreferrer">
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <img className="skyline" src={skyline} alt="" width="1536" height="1024" />
            </div>
        </section>
    );
}
