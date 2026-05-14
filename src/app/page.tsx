import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";
import RevealInit from "@/components/RevealInit";

export default function Home() {
  return (
    <>
      <RevealInit />
      <Nav />
      <Hero />
      <About />
      <div className="divider" />
      <Skills />
      <Projects />
      <div className="divider" />
      <Blog />
      <Footer />
    </>
  );
}
