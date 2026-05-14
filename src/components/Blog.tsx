import { BLOG_TOPICS } from "@/lib/data";
import { PencilIcon } from "./Icons";

export default function Blog() {
  return (
    <section id="blog">
      <div className="section-inner">
        <div className="section-label reveal">Blog</div>
        <h2 className="section-title reveal reveal-delay-1">Writing &amp; thoughts</h2>
        <p className="section-sub reveal reveal-delay-2">
          Notes on frontend development, things I&apos;m learning, and ideas worth sharing.
        </p>
        <div className="blog-coming reveal reveal-delay-3">
          <div className="blog-coming-icon">
            <PencilIcon />
          </div>
          <div className="blog-coming-title">Posts coming soon</div>
          <p className="blog-coming-sub">
            I&apos;m still a work in progress — the blog is too. Check back soon for thoughts on
            React, TypeScript, and building things for the web.
          </p>
          <div className="blog-topics">
            {BLOG_TOPICS.map((topic) => (
              <span key={topic} className="chip">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
