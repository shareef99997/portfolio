import { ArrowUpRight, Plus } from "lucide-react";
import { useLanguage } from "../Context/LanguageContext";
import { useResumeData } from "../Data/ResumeData";
import resume from "../Assets/Credentials/Resume/Shareef's Resume.pdf";

export default function Resume() {
    const { copy } = useLanguage();
    const { workExperience } = useResumeData();

    return (
        <section className="container section split" id="experience" tabIndex={-1}>
            <div className="section-label">
                <h2>{copy.nav.experience}</h2>
                <a className="text-link" href={resume} target="_blank" rel="noopener noreferrer">
                    {copy.resume} <ArrowUpRight size={18} />
                </a>
            </div>
            <div>
                {workExperience.map(job => (
                    <details className="job" key={job.companyLogo}>
                        <summary>
                            <span className="job-meta">
                                <strong>{job.company}</strong>
                                <span className="mono">{job.period}</span>
                            </span>
                            <span className="job-title">{job.title}</span>
                            <span className="description">{job.description}</span>
                            <Plus className="plus" size={22} />
                        </summary>
                        <ul>{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>
                    </details>
                ))}
            </div>
        </section>
    );
}
