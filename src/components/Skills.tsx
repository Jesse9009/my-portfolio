import { SKILLS } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-inner">
        <div className="section-label reveal">Tech stack</div>
        <h2 className="section-title reveal reveal-delay-1">What I work with</h2>
        <p className="section-sub reveal reveal-delay-2">
          Tools and technologies I reach for day-to-day.
        </p>
        <div className="skills-grid">
          {SKILLS.map((group, i) => (
            <div key={group.title} className={`skill-card reveal reveal-delay-${i + 1}`}>
              <div className="skill-card-title">{group.title}</div>
              <div className="skill-chips">
                {group.chips.map((chip) => (
                  <span key={chip} className="chip">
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
