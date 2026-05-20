import { GITHUB_URL, LINKEDIN_URL } from '@/lib/data';
import { GithubIcon, LinkedinIcon } from './Icons';
import rebelLoon from '@/assets/rebel-loon.svg';

export default function Footer() {
  return (
    <footer className="py-12 px-[clamp(1.5rem,5vw,4rem)] border-t border-border">
      <div className="max-w-[960px] mx-auto flex items-center justify-between gap-6 flex-wrap">
        <div>
          <div className="font-heading text-[0.9rem] font-semibold text-text2 tracking-[-0.01em]">
            Jesse Anderson
          </div>
          <div className="text-[0.8rem] text-text3">
            Software Engineer · Building things that matter ·{' '}
            {new Date().getFullYear()}
          </div>
        </div>
        <div className="flex w-full md:w-auto justify-between">
          <div className="flex gap-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 border border-border rounded-[8px] flex items-center justify-center text-text3 no-underline transition-[color,border-color] duration-200 hover:text-accent hover:border-accent-mid"
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 border border-border rounded-[8px] flex items-center justify-center text-text3 no-underline transition-[color,border-color] duration-200 hover:text-accent hover:border-accent-mid"
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </a>
          </div>
          <img
            src={rebelLoon.src}
            alt="Rebel Loon"
            className="w-9 h-9 md:ml-9 self-end"
          />
        </div>
      </div>
    </footer>
  );
}
