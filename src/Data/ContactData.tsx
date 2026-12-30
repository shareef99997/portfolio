import { useLanguage } from "../Context/LanguageContext";

const contactData = {
    en: {
        title: "Contact me",
        subtitle: "Let’s work together",
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
        sendMessage: "Send message",
        sending: "Sending…",
        connectWithMe: "Find me online",
        contactInfo: [
            {
                title: "Email",
                value: "Shareef.99997@gmail.com",
                link: "mailto:Shareef.99997@gmail.com"
            },
            {
                title: "Phone",
                value: "+966 582 635 947",
                link: "tel:+966582635947"
            },
            {
                title: "Location",
                value: "Riyadh, Saudi Arabia",
                link: "https://www.google.com/maps/search/?api=1&query=Riyadh%2C%20Saudi%20Arabia"
            }
        ]
    },
    ar: {
        title: "تواصل معي",
        subtitle: "لنعمل معًا",
        name: "الاسم",
        email: "البريد الإلكتروني",
        subject: "الموضوع",
        message: "الرسالة",
        sendMessage: "إرسال الرسالة",
        sending: "جارٍ الإرسال…",
        connectWithMe: "حساباتي",
        contactInfo: [
            {
                title: "البريد الإلكتروني",
                value: "Shareef.99997@gmail.com",
                link: "mailto:Shareef.99997@gmail.com"
            },
            {
                title: "الهاتف",
                value: "+966 582 635 947",
                link: "tel:+966582635947"
            },
            {
                title: "الموقع",
                value: "الرياض، المملكة العربية السعودية",
                link: "https://www.google.com/maps/search/?api=1&query=Riyadh%2C%20Saudi%20Arabia"
            }
        ]
    }
};

export const useContactData = () => {
    const { language } = useLanguage();
    return contactData[language];
};
