'use client';

import { useState, useEffect } from 'react';
import { GithubIcon } from './Icons';
import { BLOG_POSTS, PROJECTS } from '@/lib/data';

export default function Nav() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const stored = localStorage.getItem('ja-theme') as 'dark' | 'light' | null;
    if (stored) setTheme(stored);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ja-theme', theme);
  }, [theme]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] h-16 flex items-center px-[clamp(1.5rem,5vw,4rem)] bg-bg/80 backdrop-blur-[16px] border-b border-border transition-[background] duration-300">
      <a href="#hero" className="font-heading font-semibold text-[1.05rem] text-text no-underline tracking-[-0.02em]">
        <span className="text-accent">Jesse.</span>
      </a>
      <div className="ml-auto flex items-center gap-8">
        <a href="#about" className="text-sm font-medium text-text2 no-underline transition-colors duration-200 tracking-[0.01em] hover:text-text">About</a>
        <a href="#skills" className="text-sm font-medium text-text2 no-underline transition-colors duration-200 tracking-[0.01em] hover:text-text">Skills</a>
        {PROJECTS.length > 0 && <a href="#projects" className="text-sm font-medium text-text2 no-underline transition-colors duration-200 tracking-[0.01em] hover:text-text">Projects</a>}
        {BLOG_POSTS.length > 0 && <a href="#blog" className="text-sm font-medium text-text2 no-underline transition-colors duration-200 tracking-[0.01em] hover:text-text">Blog</a>}
        <button
          className="bg-bg3 border border-border rounded-full w-11 h-[26px] cursor-pointer relative shrink-0 transition-[background] duration-300 after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:w-[18px] after:h-[18px] after:rounded-full after:bg-accent after:transition-transform after:duration-[250ms] after:[transition-timing-function:cubic-bezier(.34,1.56,.64,1)] after:translate-x-[18px] dark:after:translate-x-0"
          onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          aria-label="Toggle theme"
        />
      </div>
    </nav>
  );
}
