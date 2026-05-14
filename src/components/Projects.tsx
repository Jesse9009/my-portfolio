import { PROJECTS } from "@/lib/data";
import { GithubIcon, ExternalIcon, ArrowIcon } from "./Icons";

export default function Projects() {
  return (
    <section id="projects" className="py-[clamp(5rem,10vw,9rem)] px-[clamp(1.5rem,5vw,4rem)]">
      <div className="max-w-[960px] mx-auto">
        <div className="text-[0.75rem] font-medium tracking-[0.15em] uppercase text-accent mb-4 flex items-center gap-3 before:content-[''] before:block before:w-6 before:h-px before:bg-accent reveal">
          Projects
        </div>
        <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] text-text mb-4 leading-[1.1] reveal reveal-delay-1">
          Things I&apos;ve built
        </h2>
        <p className="text-base text-text2 leading-[1.7] max-w-[540px] [text-wrap:pretty] reveal reveal-delay-2">
          A selection of projects. Replace these with your real work.
        </p>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 mt-14">
          {PROJECTS.map((p, i) => (
            <div key={p.name} className={`group bg-bg2 border border-border rounded-card overflow-hidden transition-[border-color_0.25s,transform_0.3s_cubic-bezier(.34,1.2,.64,1),box-shadow_0.3s] cursor-pointer flex flex-col hover:border-accent-mid hover:-translate-y-1 hover:shadow-[0_16px_40px_oklch(0_0_0/0.25)] reveal reveal-delay-${i + 1}`}>
              <div className="h-[180px] bg-bg3 flex items-center justify-center border-b border-border text-[0.72rem] text-text3 font-mono tracking-[0.05em] relative overflow-hidden">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,transparent_0px,transparent_12px,var(--color-border)_12px,var(--color-border)_13px)]" />
                <span className="relative z-[1] bg-bg3 py-[0.25rem] px-3 border border-border rounded-[4px]">{p.thumb}</span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex gap-[0.4rem] flex-wrap mb-[0.9rem]">
                  {p.tags.map((tag) => (
                    <span key={tag} className="text-[0.72rem] font-medium tracking-[0.05em] uppercase py-[0.2rem] px-[0.6rem] bg-accent-subtle text-accent rounded-[4px]">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="font-heading text-[1.15rem] font-semibold tracking-[-0.02em] text-text mb-2">{p.name}</div>
                <p className="text-[0.9rem] leading-[1.65] text-text2 flex-1 [text-wrap:pretty]">{p.desc}</p>
                <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
                  <div className="flex gap-4">
                    <a href={p.github} className="text-[0.8rem] font-medium text-text3 no-underline flex items-center gap-[0.35rem] transition-colors duration-200 hover:text-accent">
                      <GithubIcon /> Code
                    </a>
                    <a href={p.live} className="text-[0.8rem] font-medium text-text3 no-underline flex items-center gap-[0.35rem] transition-colors duration-200 hover:text-accent">
                      <ExternalIcon /> Live
                    </a>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-bg3 border border-border flex items-center justify-center text-text3 text-[0.75rem] transition-[background,color,border-color] duration-200 group-hover:bg-accent group-hover:text-white group-hover:border-transparent">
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
