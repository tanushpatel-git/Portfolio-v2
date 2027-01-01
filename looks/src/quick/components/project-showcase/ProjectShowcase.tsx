import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projectsData, techNames } from "@quick/data/projectsData";
import type { Project, TechItem } from "@quick/data/projectsData";
import FlexCarousel from "./FlexCarousel.jsx";
import "./project-showcase.css";

function technologyName(technology: TechItem) {
  return typeof technology === "string" ? techNames[technology] : technology.label;
}

function validExternalLink(value: string) {
  return /^https?:\/\//i.test(value.trim());
}

export function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [briefOpen, setBriefOpen] = useState(false);
  const [selectionRequest, setSelectionRequest] = useState<{ index: number } | null>(null);
  useEffect(() => {
    const select = (slug: string) => {
      const index = projectsData.findIndex((item) => item.slug === slug);
      if (index >= 0) setSelectionRequest({ index });
    };
    const onSelect = (event: Event) => select((event as CustomEvent<string>).detail);
    window.addEventListener("select-portfolio-project", onSelect);
    const slug = new URLSearchParams(window.location.search).get("project");
    if (slug) select(slug);
    return () => window.removeEventListener("select-portfolio-project", onSelect);
  }, []);
  const project: Project = projectsData[activeIndex] ?? projectsData[0];
  const backdropStartIndex = Math.max(0, projectsData.length - 4);
  const backdropImages = [
    "/projectHoverOverlay/project-hover-blueprint.webp",
    "/projectHoverOverlay/project-hover-inquiro.webp",
    "/projectHoverOverlay/project-hover-scribble3d.webp",
    "/projectHoverOverlay/project-hover-vengenceui.webp",
  ];
  const activeBackdrop = activeIndex >= backdropStartIndex
    ? backdropImages[activeIndex - backdropStartIndex]
    : project.src;
  const carouselItems = projectsData.map((item) => ({
    src: item.src,
    alt: `${item.title} project preview`,
    title: item.title,
  }));

  return (
    <section
      id="projects"
      className="project-showcase order-1 mt-8 scroll-mt-24"
      aria-labelledby="project-showcase-title"
    >
      <div
        key={project.slug}
        className="project-showcase-backdrop"
        style={{ backgroundImage: `url("${activeBackdrop}")` }}
        aria-hidden="true"
      />
      <header className="project-showcase-heading">
        <div>
          <p className="project-showcase-eyebrow">Selected work / project index</p>
          <h2 id="project-showcase-title">Projects</h2>
          <p className="project-showcase-intro">Drag, scroll, or select a project to explore.</p>
        </div>
        <div className="project-showcase-count" aria-live="polite" aria-atomic="true">
          <span>PROJECT</span>
          <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
          <i>/</i>
          <span>{String(projectsData.length).padStart(2, "0")}</span>
        </div>
      </header>

      <div className="project-carousel-stage">
        <div className="project-carousel-viewport">
          <FlexCarousel
            items={carouselItems}
            preset="liquid"
            intro="rise"
            cardHeight={0.5}
            gap={12}
            squeeze={0.2}
            focusOnClick
            captions
            fit="natural"
            radius={0}
            lensWidth={0.74}
            lensHeight={1.18}
            tilt={62}
            roundness={1}
            bend={0.34}
            reach={0.38}
            curl="twist"
            dispersion={0.45}
            liquid={0}
            followCursor={false}
            autoplay={true}
            interval={4}
            captureWheel
            selectionRequest={selectionRequest}
            onChange={(index: number) => {
              setActiveIndex(index);
              setBriefOpen(false);
            }}
            onFocusChange={(isFocused: boolean) => setBriefOpen(isFocused)}
            className="project-flex-carousel"
            style={{ height: "100%" }}
          />
        </div>
        <div className="project-carousel-edge project-carousel-edge-left" aria-hidden="true" />
        <div className="project-carousel-edge project-carousel-edge-right" aria-hidden="true" />
      </div>

      {briefOpen && <article className="project-readout" key={project.slug} aria-live="polite" aria-atomic="true">
        <div className="project-readout-topline">
          <span>Project brief</span>
          <span>{String(activeIndex + 1).padStart(2, "0")} / {String(projectsData.length).padStart(2, "0")}</span>
        </div>
        <div className="project-readout-main">
          <div>
            <p className="project-readout-label">{project.imageTitle}</p>
            <h3>{project.title}</h3>
            <p className="project-readout-description">{project.description}</p>
          </div>
          <div className="project-tech-list" aria-label="Technologies">
            {project.tech.map((item) => (
              <span key={technologyName(item)}>{technologyName(item)}</span>
            ))}
          </div>
        </div>
        <div className="project-readout-footer">
          <div className="project-action-links">
            {validExternalLink(project.github) && (
              <a href={project.github} target="_blank" rel="noreferrer" className="project-action project-action-primary">
                <SiGithub aria-hidden="true" />
                <span>View on GitHub</span>
                <ArrowUpRight aria-hidden="true" className="project-action-external" />
              </a>
            )}
            {validExternalLink(project.live) && (
              <a href={project.live} target="_blank" rel="noreferrer" className="project-action project-action-secondary">
                <ArrowUpRight aria-hidden="true" />
                <span>Open live demo</span>
                <ArrowUpRight aria-hidden="true" className="project-action-external" />
              </a>
            )}
          </div>
          <span className="project-detail-hint">Select a card to focus its preview</span>
        </div>
      </article>}
    </section>
  );
}
