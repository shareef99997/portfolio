import { useState } from "react";
import { useLanguage } from "../Context/LanguageContext";

const labels = {
    en: {
        fraud: "Fraud rate",
        claims: "1,000 claims · 24.7% overall",
        groups: ["Incident type", "Premium"],
        incidents: ["Single vehicle", "Multiple vehicles", "Parked car", "Vehicle theft"],
        premiums: ["Low", "Medium", "High", "Very high"],
        winRate: "Win rate",
        deals: ["All opportunities", "Closed deals"],
        won: "won",
        open: "open",
        lost: "lost",
    },
    ar: {
        fraud: "نسبة الاحتيال",
        claims: "١٬٠٠٠ مطالبة · النسبة الإجمالية ٢٤٫٧٪",
        groups: ["نوع الحادث", "قسط التأمين"],
        incidents: ["مركبة واحدة", "عدة مركبات", "مركبة متوقفة", "سرقة المركبة"],
        premiums: ["منخفض", "متوسط", "مرتفع", "مرتفع جدًا"],
        winRate: "نسبة الفوز",
        deals: ["جميع الفرص", "الصفقات المغلقة"],
        won: "رابحة",
        open: "مفتوحة",
        lost: "خاسرة",
    },
};

interface SwitchProps {
    options: string[];
    selected: number;
    onChange: (index: number) => void;
}

function ComparisonSwitch({ options, selected, onChange }: SwitchProps) {
    return (
        <div className="comparison-switch">
            {options.map((option, index) => (
                <button key={option} aria-pressed={selected === index} onClick={() => onChange(index)}>
                    {option}
                </button>
            ))}
        </div>
    );
}

// Values from the Fraud Detection page of the motor claims report.
const incidentRates = [29.03, 27.21, 9.52, 8.51];
const premiumRates = [50, 29.14, 23.67, 24.68];

export function ClaimsComparison() {
    const { language } = useLanguage();
    const copy = labels[language];
    const [group, setGroup] = useState(0);
    const names = group === 0 ? copy.incidents : copy.premiums;
    const rates = group === 0 ? incidentRates : premiumRates;

    return (
        <div className="comparison">
            <h3>{copy.fraud}</h3>
            <ComparisonSwitch options={copy.groups} selected={group} onChange={setGroup} />
            <div aria-live="polite" aria-atomic="true">
                {rates.map((rate, index) => (
                    <div className="rate-row" key={index}>
                        <span>{names[index]}</span>
                        <span className="rate-bar" aria-hidden="true">
                            <span style={{ width: `${rate * 2}%` }} />
                        </span>
                        <span dir="ltr">{rate.toFixed(2)}%</span>
                    </div>
                ))}
            </div>
            <p>{copy.claims}</p>
        </div>
    );
}

// The CRM overview includes both open and closed opportunities in its win rate.
const won = 4238;
const lost = 2473;
const total = 8800;
const openDeals = total - won - lost;

export function SalesComparison() {
    const { language } = useLanguage();
    const copy = labels[language];
    const [scope, setScope] = useState(0);
    const count = scope === 0 ? total : won + lost;
    const percent = (won / count * 100).toFixed(2);
    const number = new Intl.NumberFormat(language);

    return (
        <div className="comparison">
            <h3>{copy.winRate}</h3>
            <ComparisonSwitch options={copy.deals} selected={scope} onChange={setScope} />
            <div aria-live="polite" aria-atomic="true">
                <div className="sales-result">
                    <strong dir="ltr">{percent}%</strong>
                    <span dir="ltr">{number.format(won)} / {number.format(count)}</span>
                </div>
                <div className="rate-bar" aria-hidden="true">
                    <span style={{ width: `${percent}%` }} />
                </div>
                <p>
                    {number.format(won)} {copy.won} · {number.format(lost)} {copy.lost}
                    {scope === 0 && ` · ${number.format(openDeals)} ${copy.open}`}
                </p>
            </div>
        </div>
    );
}
