import { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ReelsGrid from "../components/ReelsGrid";
import SocialRow from "../components/SocialRow";
import TiltAvatar from "../components/TiltAvatar";
import { PROFILE } from "../data/profile";
import { REELS } from "../data/reels";

export default function VideoEditorPage({ mode = "all" }) {
  const isBest = mode === "best";
  const bestReels = REELS.filter((r) => r.bestPick);
  const visibleReels = isBest ? bestReels : REELS;

  useEffect(() => {
    document.title = isBest
      ? `Best Picks — Content Curator — ${PROFILE.name}`
      : `All Reels — Content Curator — ${PROFILE.name}`;
  }, [isBest]);

  return (
    <>
      <div className="gradient-blob" />
      <Navbar
        activePage={isBest ? "best-picks" : "all-reels"}
        contactHref={PROFILE.whatsappVideo}
      />

      <div className="crumbs">
        <div className="crumb-chips">
          <Link className="chip" to="/#work">
            Work
          </Link>
          {isBest ? (
            <>
              <Link className="chip" to="/video-editor/">
                All Reels
              </Link>
              <span className="chip active">Best Picks</span>
            </>
          ) : (
            <span className="chip active">All Reels</span>
          )}
        </div>
        <SocialRow />
      </div>

      <div className="detail-hero">
        <div>
          <h1>
            {isBest
              ? "Best Picks — my top 6 Instagram Reel edits"
              : "Content Curator — Tech & AI (Varun Mayya, Ansh Mehra inspo & similar channels)"}
          </h1>
          <div className="who">
            <TiltAvatar />
            <div>
              <div>
                <b>{PROFILE.name}</b>
              </div>
              <div className="role">
                Content Curator ·{" "}
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {PROFILE.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="reel-stats">
          {isBest ? (
            <>
              <div className="reel-stat">
                <strong>{bestReels.length}</strong>
                <span>Featured Best Picks</span>
              </div>
              <div className="reel-stat">
                <strong>{REELS.length}</strong>
                <span>Total Reels in Archive</span>
              </div>
            </>
          ) : (
            <>
              <div className="reel-stat">
                <strong>{REELS.length}</strong>
                <span>Edited Instagram Reels</span>
              </div>
              <div className="reel-stat">
                <strong>{bestReels.length}</strong>
                <span>Featured Best Picks</span>
              </div>
            </>
          )}
          <div className="reel-stat">
            <strong>9:16 &amp; 16:9</strong>
            <span>Auto-Sized Embeds</span>
          </div>
        </div>
      </div>

      <div className="reels-toolbar">
        <div className="filter-row" role="navigation" aria-label="Video Editor Views">
          <Link
            className="filter-pill"
            to="/video-editor/"
            aria-current={!isBest ? "page" : undefined}
          >
            All Reels ({REELS.length})
          </Link>
          <Link
            className="filter-pill"
            to="/video-editor/best-picks/"
            aria-current={isBest ? "page" : undefined}
          >
            Best Picks ({bestReels.length})
          </Link>
        </div>
        <p className="reels-count">
          {isBest
            ? `Showing ${visibleReels.length} featured best picks`
            : `Showing ${visibleReels.length} of ${REELS.length} edited reels`}
        </p>
      </div>

      <ReelsGrid reels={visibleReels} />
      <Footer />
    </>
  );
}
