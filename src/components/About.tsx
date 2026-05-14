import { ABOUT_DETAILS } from '@/lib/data';

export default function About() {
  return (
    <section id="about">
      <div className="section-inner">
        <div className="section-label reveal">About me</div>
        <h2 className="section-title reveal reveal-delay-1">
          Building things
          <br />
          for the web
        </h2>
        <div className="about-grid">
          <div className="about-bio">
            <p className="reveal reveal-delay-1">
              I&apos;m <strong>Jesse Anderson</strong>, a frontend software
              developer with a passion for crafting clean, performant web
              experiences. I care deeply about the details — from pixel-perfect
              UIs to smooth interactions.
            </p>
            <p className="reveal reveal-delay-2">
              My stack centers around <strong>React</strong> and{' '}
              <strong>TypeScript</strong>, paired with tools like Tailwind,
              GraphQL, and REST APIs. I&apos;m always learning and looking for
              new challenges.
            </p>
            <p className="reveal reveal-delay-3">
              I&apos;m currently open to new opportunities — if you think
              we&apos;d be a good fit, let&apos;s connect.
            </p>
          </div>
          <div className="about-details reveal reveal-delay-2">
            {ABOUT_DETAILS.map(({ label, value }) => (
              <div key={label} className="detail-row">
                <span className="detail-label">{label}</span>
                <span className="detail-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
