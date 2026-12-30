import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useProjectsData } from "../Data/ProjectsData";
import { useLanguage } from "../Context/LanguageContext";
import { Project } from "../types/Types";
import ProjectModal from "../components/ProjectModal";

const highlights = ["3", "5", "16"];

function ProjectLink({ project, featured }: { project: Project; featured: boolean }) {
    const { language } = useLanguage();
    return (
        <Link className={featured ? "feature" : "project-row"}
            to={`/${language}/work/${project.id}`} state={{ fromGallery: true }}>
            {featured && (
                <div className="cover">
                    <img loading="lazy" src={project.screenshots[0]} alt="" />
                </div>
            )}
            <span className="mono project-category">{project.categoryLabel ?? project.category}</span>
            <h3>{project.title}</h3>
            <ArrowUpRight className="open-arrow" aria-hidden="true" />
            {featured ? <p>{project.description}</p> : <span className="date">{project.completionDate}</span>}
        </Link>
    );
}

export default function Projects() {
    const { language, copy } = useLanguage();
    const { categories, projects } = useProjectsData();
    const [isIndex, setIndex] = useState(false);
    const [filter, setFilter] = useState(0);
    const { section, projectId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const selected = section === "work" && projects.find(project => project.id === projectId);
    const featured = highlights.map(id => projects.find(project => project.id === id)!);
    const matches = projects.filter(project => filter === 0 || project.category === categories[filter].name);

    function closeProject() {
        if (location.state?.fromGallery) navigate(-1);
        else navigate(`/${language}/work`, { replace: true });
    }

    return (
        <section id="work" className="container section work" tabIndex={-1}>
            <div className="section-head">
                <h2>{isIndex ? copy.allWork : copy.selectedWork}</h2>
                <button className="text-link" onClick={() => {
                    setIndex(!isIndex);
                    setFilter(0);
                }}>
                    {isIndex ? (
                        <><ArrowLeft className="direction" size={19} /> {copy.backToSelected}</>
                    ) : (
                        <>{copy.showAll} ({projects.length}) <ArrowRight className="direction" size={19} /></>
                    )}
                </button>
            </div>
            {isIndex ? (
                <>
                    <div className="filters" role="group" aria-label={copy.filters}>
                        {categories.map(({ name }, index) => (
                            <button key={name} aria-pressed={filter === index} onClick={() => setFilter(index)}>
                                {name === "Software Development" ? copy.development : name}
                            </button>
                        ))}
                    </div>
                    <div className="project-list" aria-live="polite">
                        {matches.map(project => <ProjectLink key={project.id} project={project} featured={false} />)}
                    </div>
                </>
            ) : (
                <div className="selected-work">
                    {featured.map(project => <ProjectLink key={project.id} project={project} featured />)}
                </div>
            )}
            {selected && <ProjectModal key={selected.id} project={selected} onClose={closeProject} />}
        </section>
    );
}
