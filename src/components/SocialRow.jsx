import { PROFILE } from "../data/profile";

export default function SocialRow() {
  return (
    <div className="social-row">
      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="6.5" cy="7.5" r="1.8" />
          <rect x="5" y="10.5" width="3" height="8" />
          <rect x="10.5" y="10.5" width="3" height="8" />
          <path d="M13.5 13.8c0-1.8 1-3.3 3-3.3 2.2 0 3 1.5 3 3.6v4.4h-3v-4c0-1-.4-1.6-1.2-1.6-.9 0-1.3.6-1.3 1.6v4h-3v-8z" />
        </svg>
      </a>
      <a
        href={PROFILE.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}
