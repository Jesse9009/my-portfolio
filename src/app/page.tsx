import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Blog from '@/components/Blog';
import Footer from '@/components/Footer';
import RevealInit from '@/components/RevealInit';
import { BLOG_POSTS, PROJECTS } from '@/lib/data';

export default function Home() {
  return (
    <>
      <RevealInit />
      <Nav />
      <Hero />
      <About />
      <Skills />
      {PROJECTS.length > 0 && <Projects />}
      {BLOG_POSTS.length > 0 && <Blog />}
      <Footer />
    </>
  );
}
