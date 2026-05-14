import { GITHUB_URL, LINKEDIN_URL } from '@/lib/data';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <div className="footer-name">Jesse Anderson</div>
          <div className="footer-copy">
            Frontend Developer · {new Date().getFullYear()}
          </div>
        </div>
        <div className="footer-socials">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="GitHub"
          >
            <GithubIcon />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="LinkedIn"
          >
            <LinkedinIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
