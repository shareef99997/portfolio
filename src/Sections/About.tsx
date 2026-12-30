import { ArrowUpRight, Download, Plus } from "lucide-react";
import { useLanguage } from "../Context/LanguageContext";
import { useResumeData } from "../Data/ResumeData";
import { useCertificationsData } from "../Data/CertificationsData";
import portrait from "../Assets/Images/personal image3.jpg";

interface CredentialProps {
    title: string;
    details: string;
    credentialUrl: string;
    credentialFile: string;
    logo: string;
    description?: string;
}

function Credential({ title, details, credentialUrl, credentialFile, logo, description }: CredentialProps) {
    const { copy } = useLanguage();
    return (
        <div className="credential">
            <img src={logo} alt="" loading="lazy" width="44" height="44" />
            <div>
                <a href={credentialUrl || credentialFile} target="_blank" rel="noopener noreferrer"
                    className="credential-title" title={copy.verify}>
                    {title} <ArrowUpRight size={16} />
                </a>
                <p>{details}</p>
                {description && <p>{description}</p>}
            </div>
            <a className="icon-button" href={credentialFile} download={`${title}.pdf`}
                aria-label={`${copy.download} — ${title}`} title={copy.download}>
                <Download size={18} />
            </a>
        </div>
    );
}

function Credentials() {
    const { copy } = useLanguage();
    const { education, courses } = useResumeData();
    const certifications = useCertificationsData();

    return (
        <div className="split qualifications">
            <h2>{copy.credentials}</h2>
            <div>
                {certifications.map(cert => (
                    <Credential key={cert.title} {...cert} logo={cert.badgeImage}
                        details={`${cert.issuer} · ${cert.date}`} />
                ))}
                <h3>{copy.education}</h3>
                {education.map(degree => (
                    <Credential key={degree.degree} {...degree} title={degree.degree}
                        logo={degree.institutionLogo} details={`${degree.institution} · ${degree.period}`} />
                ))}
                <details className="courses">
                    <summary>{copy.courses} ({courses.length}) <Plus size={22} className="plus" /></summary>
                    {courses.map(course => (
                        <Credential key={course.title} {...course} logo={course.platformLogo}
                            details={`${course.platform} · ${course.date} · ${course.hours} ${copy.hours}`} />
                    ))}
                </details>
            </div>
        </div>
    );
}

export default function About() {
    const { copy } = useLanguage();
    return (
        <section id="about" tabIndex={-1} className="container section">
            <div className="split biography">
                <img className="portrait" src={portrait} alt={copy.name} loading="lazy" width="1749" height="1512" />
                <div>
                    <h2>{copy.about}</h2>
                    <p>{copy.bio}</p>
                    <p>{copy.bioMore}</p>
                    <dl className="skills">
                        <div>
                            <dt>{copy.analytics}</dt>
                            <dd dir="ltr">Power BI, DAX, Power Query, Excel</dd>
                        </div>
                        <div>
                            <dt>{copy.analysis}</dt>
                            <dd dir="ltr">SQL, PostgreSQL, MySQL, Python, pandas, NumPy, Matplotlib, Seaborn</dd>
                        </div>
                        <div>
                            <dt>{copy.engineering}</dt>
                            <dd dir="ltr">React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Flutter, Firebase, Git</dd>
                        </div>
                    </dl>
                </div>
            </div>
            <Credentials />
        </section>
    );
}
