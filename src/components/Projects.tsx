import { PROJECTS } from "@/lib/data";
import { GithubIcon, ExternalIcon, ArrowIcon } from "./Icons";

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-inner">
        <div className="section-label reveal">Projects</div>
        <h2 className="section-title reveal reveal-delay-1">Things I&apos;ve built</h2>
        <p className="section-sub reveal reveal-delay-2">
          A selection of projects. Replace these with your real work.
        </p>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div key={p.name} className={`project-card reveal reveal-delay-${i + 1}`}>
              <div className="project-thumb">
                <div className="project-thumb-stripe" />
                <span className="project-thumb-label">{p.thumb}</span>
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {p.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-name">{p.name}</div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-footer">
                  <div className="project-links">
                    <a href={p.github} className="project-link">
                      <GithubIcon /> Code
                    </a>
                    <a href={p.live} className="project-link">
                      <ExternalIcon /> Live
                    </a>
                  </div>
                  <div className="project-arrow">
                    <ArrowIcon />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
