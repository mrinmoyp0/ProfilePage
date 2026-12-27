import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

const Hero = () => {
  const containerRef = useRef(null);
  const wordmarkRef = useRef(null);
  const midRowRef = useRef(null);
  const stripRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        stripRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45 }
      )
        .fromTo(
          wordmarkRef.current,
          { y: 24, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.65 },
          '-=0.25'
        )
        .fromTo(
          midRowRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          '-=0.35'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero-section" ref={containerRef}>
      <div className="hero-inner container">
        <div className="hero-meta-strip" ref={stripRef}>
          <span>CSE ENGINEER · ML RESEARCHER · APP BUILDER</span>
          <span className="hero-meta-muted">ASSAM, INDIA · GITHUB @MRINMOYP0</span>
        </div>

        <div className="hero-wordmark-wrap">
          <h1 className="hero-wordmark" ref={wordmarkRef}>
            MRINMOY PATHAK
          </h1>
        </div>

        <div className="hero-mid-row" ref={midRowRef}>
          <div className="hero-mid-col">
            <p className="hero-blurb">
              Building fast native Windows software, Android &amp; tablet apps with
              low-latency Jetpack Ink, and machine-learning research systems.
              Explore my recent releases, source repositories, and published work below.
            </p>
            <div className="hero-cta-row">
              <a href="#projects" className="btn-velo-primary">
                Explore Builds ↓
              </a>
              <a
                href="https://github.com/mrinmoyp0?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-velo-outline"
              >
                All GitHub Repos ↗
              </a>
              <a href="#contact" className="btn-velo-outline">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
