import { BLOG_POSTS } from '@/lib/data';
import { PencilIcon } from './Icons';

export default function Blog() {
  return (
    <section id="blog" className="bg-bg2 py-[clamp(5rem,10vw,9rem)] px-[clamp(1.5rem,5vw,4rem)]">
      <div className="max-w-[960px] mx-auto">
        <div className="text-[0.75rem] font-medium tracking-[0.15em] uppercase text-accent mb-4 flex items-center gap-3 before:content-[''] before:block before:w-6 before:h-px before:bg-accent reveal">
          Blog
        </div>
        <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] text-text mb-4 leading-[1.1] reveal reveal-delay-1">
          Writing &amp; thoughts
        </h2>
        <p className="text-base text-text2 leading-[1.7] max-w-[540px] [text-wrap:pretty] reveal reveal-delay-2">
          Things I&apos;m learning, and thoughts worth sharing.
        </p>
        {BLOG_POSTS.length === 0 ? (
          <div className="mt-14 border border-dashed border-border rounded-card py-14 px-8 flex flex-col items-center gap-4 text-center reveal reveal-delay-3">
            <div className="w-12 h-12 rounded-[12px] bg-accent-subtle border border-accent-mid flex items-center justify-center mb-[0.25rem]">
              <PencilIcon />
            </div>
            <div className="font-heading text-[1.1rem] font-semibold tracking-[-0.02em] text-text">Posts coming soon</div>
            <p className="text-[0.9rem] text-text3 max-w-[380px] leading-[1.65] [text-wrap:pretty]">
              I&apos;m still a work in progress — the blog is too. Check back soon.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
