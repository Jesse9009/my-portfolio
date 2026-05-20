import { ABOUT_DETAILS } from '@/lib/data';

export default function About() {
  return (
    <section
      id="about"
      className="py-[clamp(5rem,10vw,9rem)] px-[clamp(1.5rem,5vw,4rem)]"
    >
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
          <div className="max-[680px]:order-last">
            <p className="text-[1.05rem] leading-[1.8] text-text2 mb-5 [text-wrap:pretty] reveal reveal-delay-1">
              I'm{' '}
              <strong className="text-text font-medium">Jesse Anderson</strong>,
              a software engineer specializing in frontend development with deep
              experience in{' '}
              <strong className="text-text font-medium">React</strong> and{' '}
              <strong className="text-text font-medium">TypeScript</strong>.
              Beyond the UI, I've built and integrated backend services with
              Node.js, Express, and GraphQL, worked on serverless event-driven
              systems on AWS, and taken features from concept to production
              across the full stack.
            </p>
            <p className="text-[1.05rem] leading-[1.8] text-text2 mb-5 [text-wrap:pretty] reveal reveal-delay-2">
              I'm genuinely curious about how things work — how systems are
              designed, how data moves, and how everything connects under the
              hood. That curiosity has pushed me to grow beyond the frontend,
              and I'm continuing to deepen my understanding of backend and
              systems design while staying closely connected to product and user
              experience.
            </p>
            <p className="text-[1.05rem] leading-[1.8] text-text2 mb-5 [text-wrap:pretty] reveal reveal-delay-4">
              I'm currently open to new opportunities, especially with
              mission-driven organizations where technology can make a
              meaningful impact on people's lives. I'm drawn to teams that
              prioritize collaboration, mentorship, and who care deeply about
              what they're building and who they're building it for. If that
              sounds like a fit, let's connect.
            </p>
          </div>
          <div className="flex flex-col gap-4 reveal reveal-delay-2">
            {ABOUT_DETAILS.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col gap-[0.2rem] pb-4 border-b border-border last:border-b-0"
              >
                <span className="text-[0.72rem] font-medium tracking-[0.1em] uppercase text-text3">
                  {label}
                </span>
                <span className="text-[0.95rem] text-text font-normal">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
        <h3 className="font-heading text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold tracking-[-0.03em] text-text mt-6 mb-4 leading-[1.1] reveal reveal-delay-1">
          Beyond the Code
        </h3>
        <p className="text-[1.05rem] leading-[1.8] text-text2 mb-5 [text-wrap:pretty] reveal reveal-delay-1">
          Life outside work revolves around family — young kids, high energy,
          and the kind of beautiful chaos you can't really prepare for. Football
          season brings some structure to it all. I let the Vikings get my hopes
          up every year, only to be reminded that hope and heartbreak are kind
          of a package deal. In the quieter moments, I'm usually deep in a
          techno-thriller audiobook, a podcast, or down a rabbit hole on
          whatever topic caught my attention that week.
        </p>
      </div>
    </section>
  );
}
