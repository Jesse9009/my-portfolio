import { SKILLS } from '@/lib/data';

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-bg2 py-[clamp(5rem,10vw,9rem)] px-[clamp(1.5rem,5vw,4rem)]"
    >
      <div className="max-w-[960px] mx-auto">
        <div className="text-[0.75rem] font-medium tracking-[0.15em] uppercase text-accent mb-4 flex items-center gap-3 before:content-[''] before:block before:w-6 before:h-px before:bg-accent reveal">
          Tech stack
        </div>
        <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] text-text mb-4 leading-[1.1] reveal reveal-delay-1">
          What I work with
        </h2>
        <p className="text-base text-text2 leading-[1.7] max-w-[540px] [text-wrap:pretty] reveal reveal-delay-2">
          Tools and technologies I reach for day-to-day.
        </p>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6 mt-10 mb-10">
          {SKILLS.map((group, i) => (
            <div
              key={group.title}
              className={`bg-bg border border-border rounded-card p-6 reveal reveal-delay-${i + 1}`}
            >
              <div className="font-heading text-[0.8rem] font-semibold tracking-[0.08em] uppercase text-accent mb-4">
                {group.title}
              </div>
              <div className="flex flex-wrap gap-2">
                {group.chips.map((chip) => (
                  <span
                    key={chip}
                    className="text-[0.82rem] font-normal py-[0.3rem] px-3 bg-bg3 text-text2 rounded-full border border-border"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div>
          <h3 className="text-[clamp(1rem,3vw,1.5rem)] font-bold tracking-[-0.03em] text-text mb-4 leading-[1.1] reveal reveal-delay-1">
            Working with AI
          </h3>
          <p className="text-base text-text2 mb-3 leading-[1.7] [text-wrap:pretty] reveal reveal-delay-2">
            AI tools have become a meaningful part of how I work as a developer
            by helping me learn faster, move more efficiently, and tackle
            problems outside my comfort zone.
          </p>
          <p className="text-base text-text2 mb-3 leading-[1.7] [text-wrap:pretty] reveal reveal-delay-2">
            Planning before implementation has become a key part of my workflow,
            using AI tools to think through architecture and break down tasks. I
            work primarily with{' '}
            <strong className="text-text font-medium">GitHub Copilot</strong>,{' '}
            <strong className="text-text font-medium">Claude Code</strong>, and{' '}
            <strong className="text-text font-medium">OpenCode</strong>.
          </p>
          <p className="text-base text-text2 mb-3 leading-[1.7] [text-wrap:pretty] reveal reveal-delay-3">
            I&apos;ve also written custom agent skills: structured, reusable
            prompts built for specific tasks. This gave me practical experience
            with prompt engineering and taught me how to get consistent,
            reliable output from language models, including when to trust that
            output and when to push back on it.
          </p>
          <p className="text-base text-text2 leading-[1.7] [text-wrap:pretty] reveal reveal-delay-3">
            The architectural decisions, debugging judgment, and code ownership
            stay with me. I think of these tools as a way to move faster and
            think more clearly.
          </p>
        </div>
      </div>
    </section>
  );
}
