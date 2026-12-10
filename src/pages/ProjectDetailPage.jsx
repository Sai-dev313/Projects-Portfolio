import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Carousel from "../components/Carousel";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SocialRow from "../components/SocialRow";
import TiltAvatar from "../components/TiltAvatar";
import { PROFILE } from "../data/profile";
import { getProjectBySlug } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — ${PROFILE.name}`;
    }
  }, [project]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <div className="gradient-blob" />
      <Navbar />

      <div className="crumbs">
        <div className="crumb-chips">
          <Link className="chip" to="/#work">
            Work
          </Link>
          <span className="chip active">{project.title}</span>
        </div>
        <SocialRow />
      </div>

      <div className="detail-hero">
        <div>
          <h1>{project.headline}</h1>
          <div className="who">
            <TiltAvatar />
            <div>
              <div>
                <b>{PROFILE.name}</b>
              </div>
              <div className="role">{project.role}</div>
            </div>
          </div>
        </div>
        <div className="img">
          <Carousel images={project.screenshots} interval={3200} />
        </div>
      </div>

      <div className="detail-body">
        <div>
          <div className="section">
            <div className="label">About</div>
            <div className="about">
              <h4>{project.title}</h4>
              <p>{project.about}</p>
            </div>
          </div>
          <div className="section">
            <div className="label">Links</div>
            <div className="links">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div>
          <p className="quote">&ldquo;{project.quote}&rdquo;</p>
          <div className="section">
            <div className="label">What I Built</div>
            <ul className="list">
              {project.whatIBuilt.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <div className="section">
            <div className="label">Tech Stack</div>
            <ul className="list">
              {project.techStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
