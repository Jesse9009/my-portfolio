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
    <nav>
      <a href="#hero" className="nav-logo">
        <span>Jesse.</span>
      </a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        {PROJECTS.length > 0 && <a href="#projects">Projects</a>}
        {BLOG_POSTS.length > 0 && <a href="#blog">Blog</a>}
        <button
          className="theme-toggle"
          onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          aria-label="Toggle theme"
        />
      </div>
    </nav>
  );
}
