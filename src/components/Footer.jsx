import { PROFILE } from "../data/profile";

export default function Footer() {
  return (
    <footer>
      © {PROFILE.year} {PROFILE.name} · {PROFILE.location}
    </footer>
  );
}
