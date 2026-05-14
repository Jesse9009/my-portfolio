import { SKILLS } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="bg-bg2 py-[clamp(5rem,10vw,9rem)] px-[clamp(1.5rem,5vw,4rem)]">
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
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6 mt-14">
          {SKILLS.map((group, i) => (
            <div key={group.title} className={`bg-bg border border-border rounded-card p-6 transition-[border-color,transform] duration-[250ms] hover:border-accent-mid hover:-translate-y-0.5 reveal reveal-delay-${i + 1}`}>
              <div className="font-heading text-[0.8rem] font-semibold tracking-[0.08em] uppercase text-accent mb-4">
                {group.title}
              </div>
              <div className="flex flex-wrap gap-2">
                {group.chips.map((chip) => (
                  <span key={chip} className="text-[0.82rem] font-normal py-[0.3rem] px-3 bg-bg3 text-text2 rounded-full border border-border transition-[color,border-color,background] duration-200 hover:text-accent hover:border-accent-mid hover:bg-accent-subtle">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
