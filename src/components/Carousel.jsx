import { useEffect, useState } from "react";

export default function Carousel({ images = [], interval = 2800, staggerIndex = 0 }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let timerId;
    const staggerMs = staggerIndex * 450;

    const timeoutId = window.setTimeout(() => {
      timerId = window.setInterval(() => {
        setCurrent((prev) => (prev + 1) % images.length);
      }, interval);
    }, staggerMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (timerId !== undefined) window.clearInterval(timerId);
    };
  }, [images.length, interval, staggerIndex]);

  if (images.length === 0) return null;

  return (
    <div className="carousel">
      {images.map((image, idx) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className={idx === current ? "active" : undefined}
          loading={staggerIndex === 0 && idx === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
      <div className="dots" aria-hidden="true">
        {images.map((image, idx) => (
          <span key={image.src} className={idx === current ? "active" : undefined} />
        ))}
      </div>
    </div>
  );
}
