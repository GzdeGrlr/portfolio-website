import { useRef, useState } from "react";
import { BsGithub } from "react-icons/bs";
import { FiArrowUpRight, FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from "react-icons/fi";
import { projects } from "../data/content";
import Section from "./Section";

const filters = ["All", ...new Set(projects.flatMap((project) => project.categories))];

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      <a href={project.live} target="_blank" rel="noreferrer">{project.liveLabel} <FiArrowUpRight /></a>
      {project.repo && <a href={project.repo} target="_blank" rel="noreferrer"><BsGithub /> GitHub</a>}
    </div>
  );
}

function Preview({ project }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const { images, title } = project;
  const mobile = project.categories.includes("Mobile");
  const gallery = images.length > 1;
  const step = (amount) => setIndex((i) => (i + amount + images.length) % images.length);

  return (
    <>
      <button className="preview" onClick={() => dialog.current.showModal()} aria-label={"Preview " + title} aria-haspopup="dialog">
        {images.slice(0, mobile ? 2 : 1).map(({ src, alt }) => (
          <span className={mobile ? "phone" : "screen"} key={src}>
            <img src={src} alt={alt} loading="lazy" />
          </span>
        ))}
        <span className="expand"><FiMaximize2 /></span>
      </button>
      <dialog ref={dialog} aria-label={title} className={mobile ? "mobile-gallery" : "web-gallery"} onClose={() => setIndex(0)}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}>
        <div className="viewer">
          <div className="viewer-title">
            <strong>{title}</strong>
            <button className="icon" aria-label="Close preview" onClick={() => dialog.current.close()}><FiX /></button>
          </div>
          <div className="viewer-art">
            {gallery && <button className="icon" aria-label="Previous screenshot" onClick={() => step(-1)}><FiArrowLeft /></button>}
            <img src={images[index].src} alt={images[index].alt} loading="lazy" />
            {gallery && <button className="icon" aria-label="Next screenshot" onClick={() => step(1)}><FiArrowRight /></button>}
          </div>
          <div className="viewer-caption">
            <ProjectLinks project={project} />
            {gallery && <span aria-live="polite">{index + 1} / {images.length}</span>}
          </div>
        </div>
      </dialog>
    </>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = projects.filter((p) => filter === "All" || p.categories.includes(filter));
  const controls = (
    <div className="filters" role="group" aria-label="Filter projects">
      {filters.map((name) => (
        <button key={name} aria-pressed={name === filter} onClick={() => setFilter(name)}>{name}</button>
      ))}
    </div>
  );

  return (
    <Section id="projects" title="Selected projects" controls={controls}>
      <p className="sr-only" role="status">{filtered.length} projects shown</p>
      <div className="project-grid">
        {filtered.map((project) => (
          <article key={project.id} id={project.id}>
            <Preview project={project} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-decision">
              <h4>Product decision</h4>
              <p>{project.decision}</p>
            </div>
            <ul className="tags">
              {project.tech.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <ProjectLinks project={project} />
          </article>
        ))}
      </div>
    </Section>
  );
}
