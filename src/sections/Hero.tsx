import React, { useEffect, useState } from "react";
import Button from "@/components/Button";

const HERO_INTRO =
  "Hi 👋, I’m Yonas Kelem, a full-stack developer who designs and builds reliable, scalable web applications. I work with Python, FastAPI, React, TypeScript and PostgreSQL, with a focus on clean REST APIs, well‑structured databases and intuitive user interfaces.";
const HERO_INTRO_CHARACTERS = Array.from(HERO_INTRO);

/**
 * Hero section – matches the reference HTML.
 * Two‑column layout, heading with gradient spans, paragraph, CTA button,
 * and portrait card with the image from `public/my_image.png`.
 */
const Hero: React.FC = () => {
  const [visibleIntro, setVisibleIntro] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleIntro(HERO_INTRO);
      return;
    }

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
          <span className="hero-intro-reserve" aria-hidden="true">{HERO_INTRO}</span>
          <span className="hero-intro-live" aria-hidden="true">{visibleIntro}</span>
        </p>
        <Button className="glow" href="#contact">
          Let’s talk
        </Button>
      </div>
      <div className="portrait">
        {/* Image is duplicated in `public/my_image.png` */}
        <img
          alt="Portrait of Yonas Kelem"
          src="/my_image.png"
        />
      </div>
    </section>
  );
};

export default Hero;
