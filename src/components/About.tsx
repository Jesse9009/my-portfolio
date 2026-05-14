import { ABOUT_DETAILS } from '@/lib/data';

export default function About() {
  return (
    <section id="about" className="py-[clamp(5rem,10vw,9rem)] px-[clamp(1.5rem,5vw,4rem)]">
      <div className="max-w-[960px] mx-auto">
        <div className="text-[0.75rem] font-medium tracking-[0.15em] uppercase text-accent mb-4 flex items-center gap-3 before:content-[''] before:block before:w-6 before:h-px before:bg-accent reveal">
          About me
        </div>
        <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] text-text mb-4 leading-[1.1] reveal reveal-delay-1">
          Building things
          <br />
          for the web
        </h2>
        <div className="grid grid-cols-2 gap-[5rem] mt-14 items-start max-[680px]:grid-cols-1 max-[680px]:gap-10">
          <div>
            <p className="text-[1.05rem] leading-[1.8] text-text2 mb-5 [text-wrap:pretty] reveal reveal-delay-1">
              I&apos;m <strong className="text-text font-medium">Jesse Anderson</strong>, a frontend software
              developer with a passion for crafting clean, performant web
              experiences. I care deeply about the details — from pixel-perfect
              UIs to smooth interactions.
            </p>
            <p className="text-[1.05rem] leading-[1.8] text-text2 mb-5 [text-wrap:pretty] reveal reveal-delay-2">
              My stack centers around <strong className="text-text font-medium">React</strong> and{' '}
              <strong className="text-text font-medium">TypeScript</strong>, paired with tools like Tailwind,
              GraphQL, and REST APIs. I&apos;m always learning and looking for
              new challenges.
            </p>
            <p className="text-[1.05rem] leading-[1.8] text-text2 mb-5 [text-wrap:pretty] reveal reveal-delay-3">
              I&apos;m currently open to new opportunities — if you think
              we&apos;d be a good fit, let&apos;s connect.
            </p>
          </div>
          <div className="flex flex-col gap-4 reveal reveal-delay-2">
            {ABOUT_DETAILS.map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-[0.2rem] pb-4 border-b border-border last:border-b-0">
                <span className="text-[0.72rem] font-medium tracking-[0.1em] uppercase text-text3">{label}</span>
                <span className="text-[0.95rem] text-text font-normal">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
