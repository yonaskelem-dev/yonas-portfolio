import React, { useEffect, useState } from "react";
import Button from "@/components/Button";
import { profile } from "@/data/profile";

const HERO_INTRO = profile.heroIntro;
const HERO_INTRO_CHARACTERS = Array.from(HERO_INTRO);

/**
 * Hero section – matches the reference HTML.
 * Two‑column layout, heading with gradient spans, paragraph, CTA button,
 * and portrait card with the image from `public/my_image.png`.
 */
const Hero: React.FC = () => {
  const [visibleIntro, setVisibleIntro] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ?
      HERO_INTRO
    : "",
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let position = 0;
    const timer = window.setInterval(() => {
      position += 1;
      setVisibleIntro(HERO_INTRO_CHARACTERS.slice(0, position).join(""));
      if (position >= HERO_INTRO_CHARACTERS.length) window.clearInterval(timer);
    }, 18);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <h1 className="leading-[1.05] font-bold mb-7">
          <span className="serif">A creative</span>
          <span className="grad">
            <span className="g1">Full Stack</span>{" "}
            <span className="g2">Developer</span>
          </span>
        </h1>
        <p className="hero-intro" aria-label={HERO_INTRO}>
          <span className="hero-intro-reserve" aria-hidden="true">
            {HERO_INTRO}
          </span>
          <span className="hero-intro-live" aria-hidden="true">
            {visibleIntro}
          </span>
        </p>
        <Button className="glow" href="#contact">
          Let’s talk
        </Button>
      </div>
      <div className="portrait">
        {/* Image is duplicated in `public/my_image.png` */}
        <img alt={`Portrait of ${profile.name}`} src={profile.portrait} />
      </div>
    </section>
  );
};

export default Hero;
