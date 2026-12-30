import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useLanguage } from "../Context/LanguageContext";
import { Project } from "../types/Types";
import { ClaimsComparison, SalesComparison } from "./ReportComparison";

interface ProjectModalProps {
    project: Project;
    onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
    const { language, copy } = useLanguage();
    const dialog = useRef<HTMLDialogElement>(null);
    const [current, setCurrent] = useState(0);
    const [expanded, setExpanded] = useState(false);
    const [zoomed, setZoomed] = useState(false);
    const images = project.screenshots.length ? project.screenshots : [project.image];
    const isApp = Boolean(project.categoryLabel);

    useLayoutEffect(() => {
        const element = dialog.current!;
        element.showModal();
        return () => element.close();
    }, []);

    function step(offset: number) {
        setZoomed(false);
        setCurrent(index => (index + offset + images.length) % images.length);
    }

    function dismiss() {
        if (!expanded) return onClose();
        setZoomed(false);
        setExpanded(false);
    }

    function toggleImage() {
        if (expanded) setZoomed(!zoomed);
        else setExpanded(true);
    }

    const zoomLabel = zoomed ? copy.fitImage : copy.actualSize;
    return (
        <dialog ref={dialog} className={expanded ? "project-dialog expanded" : "project-dialog"}
            aria-label={project.title}
            onCancel={event => {
                event.preventDefault();
                dismiss();
            }}
            onClick={event => {
                if (event.target === event.currentTarget) dismiss();
            }}
            onKeyDown={event => {
                if (zoomed) return;
                if (event.key === "ArrowRight") step(language === "ar" ? -1 : 1);
                if (event.key === "ArrowLeft") step(language === "ar" ? 1 : -1);
            }}
        >
            <div className="case-study">
                <div className="dialog-header">
                    <span className="mono">{project.categoryLabel ?? project.category} &nbsp; / &nbsp; {project.completionDate}</span>
                    <button className="icon-button" aria-label={expanded ? copy.shrink : copy.close} onClick={dismiss}><X /></button>
                </div>
                <div className="gallery" role="group" aria-label={copy.gallery}>
                    <div className={zoomed ? "image-scroll zoomed" : "image-scroll"} dir="ltr">
                        <button className="current-shot" aria-label={expanded ? zoomLabel : copy.expand}
                            onClick={toggleImage}>
                            <img src={images[current]} alt={`${project.title} — ${current + 1}`} />
                            <span><Maximize2 size={18} /></span>
                        </button>
                    </div>
                    <div className="gallery-controls">
                        <button className="icon-button" aria-label={copy.previous} onClick={() => step(-1)}>
                            <ChevronLeft className="direction" />
                        </button>
                        <span className="mono" dir="ltr" aria-live="polite">{current + 1} / {images.length}</span>
                        <button className="icon-button" aria-label={copy.next} onClick={() => step(1)}>
                            <ChevronRight className="direction" />
                        </button>
                        {expanded && (
                            <button className="icon-button" aria-label={zoomLabel} title={zoomLabel} onClick={toggleImage}>
                                {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
                            </button>
                        )}
                    </div>
                </div>
                <div className="project-notes">
                    <h2>{project.title}</h2>
                    <p>{project.longDescription}</p>
                    <div className="case-links">
                        {project.projectUrl && (
                            <a className="button primary" href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                                {isApp ? copy.site : copy.report} <ArrowUpRight size={17} />
                            </a>
                        )}
                        {project.githubUrl && (
                            <a className="button" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                <Github size={17} /> {copy.source}
                            </a>
                        )}
                    </div>
                    {project.id === "3" && <ClaimsComparison />}
                    {project.id === "5" && <SalesComparison />}
                    <div className="findings">
                        <h3>{isApp ? copy.useCases : copy.insights}</h3>
                        <ul>{project.impact.map(item => <li key={item}>{item}</li>)}</ul>
                        <h3>{copy.features}</h3>
                        <ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul>
                    </div>
                    <p className="tool-list">{project.technologies.join("  ·  ")}</p>
                </div>
            </div>
        </dialog>
    );
}
