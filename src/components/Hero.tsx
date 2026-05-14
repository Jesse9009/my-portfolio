import { GITHUB_URL, LINKEDIN_URL, PROJECTS } from '@/lib/data';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero() {
  return (
    <section id="hero">
      <div className="section-inner">
        <div className="hero-eyebrow reveal">Available for work</div>
        <h1 className="hero-name reveal reveal-delay-1">
          Jesse
          <br />
          <span className="line2">Anderson</span>
        </h1>
        <p className="hero-tagline reveal reveal-delay-2">
          Frontend developer who enjoys learning and building.
        </p>
        <div className="hero-actions reveal reveal-delay-3">
          {PROJECTS.length > 0 && (
            <a href="#projects" className="btn-primary">
              View my work
            </a>
          )}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <GithubIcon /> GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <LinkedinIcon /> LinkedIn
          </a>
        </div>
        <p className="hero-wip reveal reveal-delay-4">
          <span className="wip-dot" />
          This site is a work in progress — just like me.
        </p>
        <div className="hero-scroll-hint reveal reveal-delay-4">
          <span className="scroll-line" />
          <span>scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
