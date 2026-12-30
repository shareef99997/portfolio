import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../Context/LanguageContext";
import { useContactData } from "../Data/ContactData";
import { socialLinks } from "../Data/SocialLinksData";

function ContactForm() {
    const { copy } = useLanguage();
    const fields = useContactData();
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (status === "sending") return;

        const form = event.currentTarget;
        setStatus("sending");
        try {
            await emailjs.sendForm("shareef_portfolio", "template_9lsgkx7", form, "VONWVF5lDExBpxU1f");
            form.reset();
            setStatus("sent");
        } catch {
            setStatus("failed");
        }
    }

    return (
        <form onSubmit={handleSubmit} onChange={() => setStatus("idle")}>
            <fieldset disabled={status === "sending"}>
                <div className="sender">
                    <label>{fields.name}<input name="user_name" autoComplete="name" required /></label>
                    <label>{fields.email}<input name="user_email" type="email" autoComplete="email" required /></label>
                </div>
                <label>{fields.subject}<input name="subject" required /></label>
                <label>{fields.message}<textarea name="message" rows={4} required /></label>
                <button className="button primary" type="submit">
                    {status === "sending" ? fields.sending : fields.sendMessage} <ArrowUpRight size={18} />
                </button>
            </fieldset>
            <p role="status" className={status === "failed" ? "error" : ""}>
                {status === "sent" && copy.thanks}
                {status === "failed" && copy.failed}
            </p>
        </form>
    );
}

export default function Contact() {
    const { language, copy } = useLanguage();
    const { contactInfo } = useContactData();
    return (
        <section id="contact" tabIndex={-1}>
            <div className="container">
                <div className="contact-body">
                    <div>
                        <h2>{copy.contactTitle}</h2>
                        <p>{copy.contactIntro}</p>
                        <address>
                            {contactInfo.map(contact => (
                                <a key={contact.link} href={contact.link}
                                    dir={contact.link.startsWith("tel:") ? "ltr" : "auto"}>
                                    {contact.value}
                                </a>
                            ))}
                        </address>
                        <div className="social-icons">
                            {socialLinks.filter(link => link.label !== "Email").map(link => (
                                <a key={link.label} className="icon-button" href={link.href}
                                    target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label}>
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                    <ContactForm />
                </div>
                <footer>
                    <span>© {new Date().getFullYear()} {copy.name}</span>
                    <Link className="text-link" to={`/${language}`}>{copy.top} <ArrowUp size={17} /></Link>
                </footer>
            </div>
        </section>
    );
}
