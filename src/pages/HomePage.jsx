import { useEffect } from "react";
import { Link } from "react-router-dom";
import Carousel from "../components/Carousel";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { PROFILE } from "../data/profile";
import { PROJECTS } from "../data/projects";

export default function HomePage() {
  useEffect(() => {
    document.title = `${PROFILE.name} — Work`;
  }, []);

  return (
    <>
      <div className="gradient-blob" />
      <Navbar activePage="work" />

      <section className="hero">
        <h1>Let&apos;s build what&apos;s next.</h1>
        <p>
          I build AI-assisted products end to end — from a loosely-defined idea to a
          live, working site. Here&apos;s what I&apos;ve shipped so far.
        </p>
        <div className="cta-row">
          <a
            className="btn"
            href={PROFILE.whatsappWork}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message on WhatsApp →
          </a>
          <a
            className="btn btn-outline"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub →
          </a>
          <Link className="btn btn-outline" to="/video-editor/">
            All Reels →
          </Link>
        </div>
      </section>

      <section id="work" className="playground">
        {PROJECTS.map((project, index) => (
          <Link
            key={project.slug}
            className="card"
            to={`/projects/${project.slug}/`}
          >
            <div className="thumb">
              <Carousel
                images={project.screenshots}
                interval={2800}
                staggerIndex={index}
              />
              <span className="tag">{project.tag}</span>
            </div>
            <div className="meta">
              <h3>{project.title}</h3>
              <p>{project.cardDescription}</p>
            </div>
          </Link>
        ))}
      </section>

      <Footer />
    </>
  );
}
