import { useEffect, useRef, useState } from "react";
import { Container, SectionLabel, SectionHeading, SpotlightCard } from "./ui";
import EVMarketScreen from "./EVMarketScreen";
import { ChevronDown, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const evProjectId = "ev-market-screening";
const evPanelId = "ev-market-screening-demo";
const linksToCaseStudy = () => window.location.hash === `#${evProjectId}`;
const slidePositions = ["active", "right", "far-right", "far-left", "left"];
const browseButton = "grid size-11 place-items-center rounded-full border border-border bg-surface-elevated text-text-primary hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const projects = [
    {
        number: "01",
        id: evProjectId,
        title: "Electric Two-Wheeler Market Screening",
        category: "Business Analytics — Market Entry",
        description:
            "Market-entry analysis of 582,387 electric two-wheeler registrations in 2025 across four Indian states. Three scoring scenarios identify Karnataka and Maharashtra for pilot diligence.",
        technologies: ["Python", "Power BI", "VAHAN"],
    },
    {
        number: "02",
        title: "Royal Taste Food Products",
        category: "Client Project — Product & Delivery",
        description:
            "A client website for a Kerala food business, connecting catalogue discovery, product filtering, cart selection and WhatsApp ordering in a responsive buyer journey.",
        scope: ["Product showcase & catalog", "Ordering workflow", "Responsive, modern UI"],
        technologies: ["React", "Tailwind CSS", "Vercel"],
        link: "https://royaltastefoodproducts.in",
        linkLabel: "Visit Website",
    },
    {
        number: "03",
        title: "Samvadini — ASL Communication Prototype",
        category: "Computer Vision — Accessibility",
        description:
            "An on-device fingerspelling prototype that turns recognized handshapes into editable text and speech. It includes personal letter calibration, quick phrases, and a guided experimental J/Z motion check.",
        scope: ["Static letter recognition", "Personal calibration", "Text and speech communication"],
        technologies: ["MediaPipe", "JavaScript", "Python", "scikit-learn"],
        link: "https://samvadini.vercel.app",
        linkLabel: "Try Samvadini",
    },

    {
        number: "04",
        title: "Plantex",
        category: "Group Research — Decision Support",
        description:
            "Co-authored group research on agricultural decision support, combining soil and environmental inputs for crop recommendations with leaf-image analysis for disease detection.",
        scope: ["ML-Based Prediction System", "Computer Vision Integration", "Full-Stack Web Application", "Production Deployment"],
        technologies: ["Python", "Flask", "Machine Learning", "TensorFlow", "OpenCV", "Scikit-Learn", "HTML", "CSS", "JavaScript", "Render"],
        link: "https://ijsrem.com/uploads/production/PLANTEX-PLANT-RECOMMENDATIONS-AND-LEAF-DISEASE-DETECTION-USING-IOT-AND-MACHINE-LEARNING.pdf",
        linkLabel: "Read Research Paper",
        badge: "Published Research",
    },
    {
        number: "05",
        title: "Airfare Intelligence Dashboard",
        category: "Business Analytics — Market Intelligence",
        description:
            "A U.S. DOT market-screening case study across 10,001 route-quarter records. Passenger-weighted fare benchmarking and carrier-share analysis identify 23 priority markets in 2026 Q2.",
        scope: ["Decision screening and fare benchmarking", "Quarterly trends and interactive route map", "Sortable market evidence with CSV export"],
        technologies: ["Python", "JavaScript", "Chart.js", "D3 Geo", "Express"],
        link: "https://airfaredashboard.onrender.com/",
        linkLabel: "Explore Case Study",
    },
];

export default function Projects() {
    const [caseStudyOpen, setCaseStudyOpen] = useState(linksToCaseStudy);
    const [activeProject, setActiveProject] = useState(0);
    const [showAll, setShowAll] = useState(false);
    const swipeStart = useRef(null);
    const caseStudyExpanded = caseStudyOpen && activeProject === 0;

    useEffect(() => {
        const openLinkedCaseStudy = () => {
            if (linksToCaseStudy()) {
                setActiveProject(0);
                setCaseStudyOpen(true);
            }
        };
        window.addEventListener("hashchange", openLinkedCaseStudy);
        return () => window.removeEventListener("hashchange", openLinkedCaseStudy);
    }, []);

    function moveSlide(delta) {
        setActiveProject((index) => (index + delta + projects.length) % projects.length);
    }

    function onCarouselKeyDown(event) {
        if (showAll || !event.target.closest("[data-project-controls]")) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        moveSlide(event.key === "ArrowRight" ? 1 : -1);
    }

    function beginSwipe(event) {
        if (showAll || caseStudyExpanded || event.pointerType !== "touch" ||
            event.target.closest("a, button, input, select")) return;
        swipeStart.current = { x: event.clientX, y: event.clientY };
    }

    function endSwipe(event) {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (!start) return;

        const x = event.clientX - start.x;
        const y = event.clientY - start.y;
        if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y)) moveSlide(x < 0 ? 1 : -1);
    }

    return (
        <section id="projects" className="pb-18 pt-14 md:pb-24 md:pt-18">
            <Container>
                <SectionLabel>Featured Projects</SectionLabel>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
                    <SectionHeading>Selected work.</SectionHeading>
                    <button
                        type="button"
                        aria-controls="featured-projects"
                        onClick={() => setShowAll((current) => !current)}
                        className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-text-primary hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                        {showAll ? "Back to carousel" : "View all projects"}
                    </button>
                </div>

                <div
                    role={showAll ? undefined : "region"}
                    aria-roledescription={showAll ? undefined : "carousel"}
                    aria-label={showAll ? undefined : "Featured projects"}
                    onKeyDown={onCarouselKeyDown}
                >
                    {!showAll && (
                        <div data-project-controls className="mb-3 flex items-center justify-between gap-4">
                            <p className="text-sm font-medium text-text-secondary" aria-live="polite">
                                <span className="sr-only">{projects[activeProject].title}, project </span>
                                {activeProject + 1} of {projects.length}
                            </p>
                            <div className="flex gap-2">
                                <button type="button" className={browseButton} aria-label="Previous project" onClick={() => moveSlide(-1)}>
                                    <ChevronLeft aria-hidden="true" size={20} />
                                </button>
                                <button type="button" className={browseButton} aria-label="Next project" onClick={() => moveSlide(1)}>
                                    <ChevronRight aria-hidden="true" size={20} />
                                </button>
                            </div>
                        </div>
                    )}
                    <div
                        id="featured-projects"
                        className={showAll ? "grid grid-cols-1 gap-6 md:grid-cols-2" : "featured-carousel"}
                        data-expanded={!showAll && caseStudyExpanded}
                        onPointerDown={beginSwipe}
                        onPointerUp={endSwipe}
                        onPointerCancel={() => { swipeStart.current = null; }}
                    >
                        {projects.map((project, i) => {
                            const hasCaseStudy = project.id === evProjectId;
                            const active = i === activeProject;
                            const expanded = hasCaseStudy && caseStudyOpen && (showAll || active);
                            const position = slidePositions[(i - activeProject + projects.length) % projects.length];

                            return (
                                <article key={project.title} id={project.id}
                                    className={`featured-slide w-full ${showAll && expanded ? "md:col-span-2" : ""}`}
                                    data-position={showAll ? undefined : position}
                                    inert={!showAll && !active}
                                >
                                    <SpotlightCard className="featured-card h-full p-5 sm:p-8 md:p-10">
                                        {/* Header row */}
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3 flex-wrap">
                                                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-tertiary block group-hover:text-accent transition-colors duration-500">
                                                    {project.category}
                                                </span>
                                                {project.badge && (
                                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-semibold uppercase tracking-wider text-emerald-500">
                                                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 L15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2z" /></svg>
                                                        {project.badge}
                                                    </span>
                                                )}
                                            </div>
                                                {showAll && (
                                                    <span className="text-[14px] font-mono text-text-tertiary opacity-40 shrink-0">
                                                        {project.number}
                                                    </span>
                                                )}
                                        </div>

                                        <div className="mt-auto flex flex-col pt-5 sm:pt-8">
                                            <h3 className="text-[clamp(1.5rem,4.2vw,3.25rem)] leading-[1.03] font-bold tracking-tight text-text-primary mb-4 group-hover:text-accent transition-colors duration-500">
                                                {project.title}
                                            </h3>

                                            <p className="mb-5 max-w-md text-sm leading-relaxed text-text-secondary sm:mb-8 sm:text-[15px]">
                                                {project.description}
                                            </p>

                                            <div className="mb-5 flex flex-wrap gap-2 sm:mb-8">
                                                {project.technologies.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="text-[11px] font-medium text-text-tertiary border border-border-subtle bg-surface px-3 py-1.5 rounded-full group-hover:border-accent/30 group-hover:text-text-secondary transition-all duration-500"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="flex items-center justify-between">
                                                {hasCaseStudy && (
                                                    <button
                                                        type="button"
                                                        aria-expanded={expanded}
                                                        aria-controls={evPanelId}
                                                        onClick={() => {
                                                            setActiveProject(i);
                                                            setCaseStudyOpen(!expanded);
                                                        }}
                                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-text-primary px-6 py-3 text-[13px] font-semibold text-surface transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                                                    >
                                                        {expanded ? "Hide Case Study" : "Explore Case Study"}
                                                        <ChevronDown size={16} aria-hidden="true" className={expanded ? "rotate-180" : ""} />
                                                    </button>
                                                )}
                                                {project.link && (
                                                    <a
                                                        href={project.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="group/link inline-flex items-center justify-center gap-2 px-6 py-3 bg-text-primary text-surface rounded-full text-[13px] font-semibold transition-transform hover:scale-105 active:scale-95 duration-500"
                                                    >
                                                        {project.linkLabel}
                                                        <ExternalLink size={14} strokeWidth={2} className="group-hover/link:rotate-12 transition-transform duration-300" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        {hasCaseStudy && <EVMarketScreen id={evPanelId} open={expanded} />}
                                    </SpotlightCard>
                                </article>
                            );
                        })}
                    </div>
                    {!showAll && (
                        <div data-project-controls role="group" aria-label="Select a featured project" className="mt-3 flex justify-center">
                            {projects.map((project, index) => (
                                <button type="button" key={project.title} aria-label={`Show ${project.title}`}
                                    aria-current={index === activeProject ? "true" : undefined}
                                    title={project.title}
                                    onClick={() => setActiveProject(index)}
                                    className="group/dot grid size-9 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                >
                                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-text-tertiary transition-all group-aria-[current=true]/dot:w-5 group-aria-[current=true]/dot:bg-accent motion-reduce:transition-none" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </Container>
        </section>
    );
}
