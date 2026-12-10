import { useEffect, useMemo, useRef, useState } from "react";
import { PROFILE } from "../data/profile";

function ensureInstagramEmbedScript() {
  if (window.instgrm?.Embeds) {
    window.instgrm.Embeds.process();
    return;
  }

  const existing = document.querySelector('script[src*="instagram.com/embed.js"]');
  if (existing) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.instagram.com/embed.js";
  script.onload = () => {
    window.instgrm?.Embeds?.process();
  };
  document.body.appendChild(script);
}

function ReelCard({ reel, orderIndex, onDetectAspect }) {
  const frameRef = useRef(null);

  useEffect(() => {
    const frameEl = frameRef.current;
    if (!frameEl) return undefined;

    frameEl.innerHTML = "";
    const blockquote = document.createElement("blockquote");
    blockquote.className = "instagram-media";
    blockquote.setAttribute("data-instgrm-permalink", `${reel.url}?utm_source=ig_embed`);
    blockquote.setAttribute("data-instgrm-version", "14");
    blockquote.style.cssText =
      "background:#FFF;border:0;border-radius:0;box-shadow:none;margin:0;max-width:100%;min-width:0;padding:0;width:100%;";

    const fallback = document.createElement("a");
    fallback.className = "reel-fallback";
    fallback.href = reel.url;
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    fallback.textContent = "Loading Instagram Reel — Watch on Instagram ↗";
    blockquote.appendChild(fallback);
    frameEl.appendChild(blockquote);

    let resizeTimer;
    let resizeObserver;
    let mutationObserver;

    if (!reel.aspect && typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver((entries) => {
        entries.forEach((entry) => {
          const iframe = entry.target;
          if (!iframe.classList.contains("instagram-media-rendered")) return;
          const { width, height } = entry.contentRect;
          if (width < 120 || height < 220) return;

          if (resizeTimer) window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            const liveRect = iframe.getBoundingClientRect();
            if (liveRect.width < 120 || liveRect.height < 220) return;
            const ratio = liveRect.height / liveRect.width;
            const detected = ratio < 1.55 ? "16:9" : "9:16";
            onDetectAspect(reel.id, detected);
          }, 250);
        });
      });

      mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach((m) => {
          m.addedNodes.forEach((node) => {
            if (node.nodeType !== 1) return;
            if (node.tagName === "IFRAME") {
              resizeObserver.observe(node);
            } else {
              node.querySelectorAll?.("iframe").forEach((ifr) => resizeObserver.observe(ifr));
            }
          });
        });
      });

      mutationObserver.observe(frameEl, { childList: true, subtree: true });
    }

    ensureInstagramEmbedScript();
    if (window.instgrm?.Embeds) {
      window.instgrm.Embeds.process(frameEl);
    }

    return () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      frameEl.innerHTML = "";
    };
  }, [reel.aspect, reel.id, reel.url, onDetectAspect]);

  return (
    <article
      className="card reel-card"
      data-best={reel.bestPick ? "true" : "false"}
      data-order={orderIndex}
    >
      <div className="reel-frame" ref={frameRef} />
      <div className="reel-meta">
        <div className="reel-title-wrap">
          <span className="reel-title">{reel.title}</span>
          {reel.bestPick ? <span className="reel-badge">Best Pick</span> : null}
        </div>
        <a
          className="reel-ext"
          href={reel.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch on IG ↗
        </a>
      </div>
    </article>
  );
}

export default function ReelsGrid({ reels }) {
  const [aspectOverrides, setAspectOverrides] = useState({});

  const handleDetectAspect = useMemo(
    () => (id, detected) => {
      setAspectOverrides((prev) => {
        if (prev[id] === detected) return prev;
        return { ...prev, [id]: detected };
      });
    },
    []
  );

  const verticalReels = [];
  const wideReels = [];

  reels.forEach((reel, index) => {
    const aspect = reel.aspect || aspectOverrides[reel.id] || "9:16";
    const entry = { reel, index };
    if (aspect === "16:9") {
      wideReels.push(entry);
    } else {
      verticalReels.push(entry);
    }
  });

  return (
    <div className="reels-groups">
      <section className="reels-group" aria-labelledby="heading-vertical" hidden={verticalReels.length === 0}>
        <div className="reels-group-head">
          <h2 id="heading-vertical" className="reels-group-title">
            Vertical Edits
            <span className="reels-group-ratio">9:16</span>
          </h2>
          <span className="reels-group-count">
            {verticalReels.length} {verticalReels.length === 1 ? "reel" : "reels"}
          </span>
        </div>
        <div className="reels-grid">
          {verticalReels.map(({ reel, index }) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              orderIndex={index}
              onDetectAspect={handleDetectAspect}
            />
          ))}
        </div>
      </section>

      <section className="reels-group" aria-labelledby="heading-widescreen" hidden={wideReels.length === 0}>
        <div className="reels-group-head">
          <h2 id="heading-widescreen" className="reels-group-title">
            Widescreen Edits
            <span className="reels-group-ratio">16:9</span>
          </h2>
          <span className="reels-group-count">
            {wideReels.length} {wideReels.length === 1 ? "reel" : "reels"}
          </span>
        </div>
        <div className="reels-grid">
          {wideReels.map(({ reel, index }) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              orderIndex={index}
              onDetectAspect={handleDetectAspect}
            />
          ))}
        </div>
      </section>

      <noscript>
        <p className="wrap">
          Enable JavaScript to view the embedded Instagram Reels, or visit{" "}
          <a href={PROFILE.instagramReels} target="_blank" rel="noopener noreferrer">
            {PROFILE.instagramHandle} on Instagram
          </a>
          .
        </p>
      </noscript>
    </div>
  );
}
