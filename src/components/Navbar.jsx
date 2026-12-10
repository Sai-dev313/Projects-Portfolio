import { Link } from "react-router-dom";
import { PROFILE } from "../data/profile";

export default function Navbar({ activePage = null, contactHref = PROFILE.whatsappWork }) {
  return (
    <nav className="nav">
      <Link className="logo" to="/">
        <span className="logo-name">{PROFILE.name}</span>
        <span className="logo-role">{PROFILE.role}</span>
      </Link>
      <div className="links">
        <Link to="/#work" aria-current={activePage === "work" ? "page" : undefined}>
          Work
        </Link>
        <Link
          to="/video-editor/"
          aria-current={activePage === "all-reels" ? "page" : undefined}
        >
          All Reels
        </Link>
        <a href={contactHref} target="_blank" rel="noopener noreferrer">
          Contact
        </a>
      </div>
      <a className="btn" href={contactHref} target="_blank" rel="noopener noreferrer">
        Let&apos;s Talk →
      </a>
    </nav>
  );
}
