import { GITHUB_URL, LINKEDIN_URL, PROJECTS } from '@/lib/data';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center pt-[calc(4rem+4rem)] px-[clamp(1.5rem,5vw,4rem)] pb-[clamp(5rem,10vw,9rem)]"
    >
      <div className="max-w-[960px] mx-auto">
        <div className="text-[0.8rem] font-medium tracking-[0.15em] uppercase text-accent mb-6 flex items-center gap-3 before:content-[''] before:block before:w-8 before:h-px before:bg-accent reveal">
          Available for work
        </div>
        <h1 className="font-heading text-[clamp(3.5rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-text mb-5 reveal reveal-delay-1">
          Jesse
          <br />
          <span className="text-accent">Anderson</span>
        </h1>
        <p className="text-[clamp(1rem,2.2vw,1.3rem)] font-light text-text2 max-w-[480px] leading-[1.65] mb-11 [text-wrap:pretty] reveal reveal-delay-2">
          Software engineer with 6+ years building across the full stack.
          Frontend-focused, with real experience in backend APIs, cloud
          infrastructure, and end-to-end feature delivery.
        </p>
        <div className="flex gap-4 flex-wrap reveal reveal-delay-3">
          {PROJECTS.length > 0 && (
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3 bg-accent text-white font-body text-[0.9rem] font-medium rounded-card no-underline transition-[opacity,transform] duration-200 border-none cursor-pointer hover:opacity-[0.88]"
            >
              View my work
            </a>
          )}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 bg-transparent border border-border text-text2 font-body text-[0.9rem] font-medium rounded-card no-underline transition-[border-color,color,transform] duration-200 cursor-pointer hover:border-accent-mid hover:text-accent"
          >
            <GithubIcon /> GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 bg-transparent border border-border text-text2 font-body text-[0.9rem] font-medium rounded-card no-underline transition-[border-color,color,transform] duration-200 cursor-pointer hover:border-accent-mid hover:text-accent"
          >
            <LinkedinIcon /> LinkedIn
          </a>
        </div>
        {/* <p className="mt-8 inline-flex items-center gap-[0.6rem] text-[0.82rem] text-text3 italic reveal reveal-delay-4">
          <span className="inline-block w-[7px] h-[7px] rounded-full bg-accent opacity-60 shrink-0 animate-[wipPulse_2.8s_ease-in-out_infinite]" />
          This site is a work in progress — just like me.
        </p> */}
        <div className="mt-12 flex items-center gap-3 text-[0.78rem] text-text3 tracking-[0.05em] reveal reveal-delay-4">
          <span className="w-12 h-px bg-text3 animate-[scrollPulse_2.5s_ease-in-out_infinite]" />
          <span>scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
