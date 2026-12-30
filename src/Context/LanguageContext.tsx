import { useParams } from "react-router-dom";
import { portfolio } from "../translations/portfolio";

export function useLanguage() {
    const { lang } = useParams();
    const language = lang === "ar" ? "ar" : "en";
    return { language, copy: portfolio[language] } as const;
}
