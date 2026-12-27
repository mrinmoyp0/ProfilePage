import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-card-wrapper', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-card-wrapper',
          start: 'top 85%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">[ CONNECT ]</p>
          <h2 className="title gradient-text">Get In Touch</h2>
          <p className="subtitle">Let&apos;s build something together</p>
        </div>

        <div className="contact-card-wrapper">
          <div className="contact-card velo-glass">
            <p className="contact-message">
              I&apos;m open to software engineering, mobile/desktop systems, and ML research opportunities. Reach out via email or explore my code on GitHub.
            </p>

            <div className="contact-info">
              <a href="mailto:mrinmoypathak159@gmail.com" className="contact-item">
                <span className="contact-tag">EMAIL</span>
                <span>mrinmoypathak159@gmail.com</span>
              </a>
              <a
                href="https://github.com/mrinmoyp0"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <span className="contact-tag">GITHUB</span>
                <span>github.com/mrinmoyp0 ↗</span>
              </a>
              <div className="contact-item">
                <span className="contact-tag">PHONE</span>
                <span>6000065764</span>
              </div>
              <div className="contact-item">
                <span className="contact-tag">LOC</span>
                <span>Assam, India</span>
              </div>
            </div>

            <div className="contact-cta-row">
              <a href="mailto:mrinmoypathak159@gmail.com" className="btn-velo-primary">
                Send Email ↗
              </a>
              <a
                href="https://github.com/mrinmoyp0?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-velo-outline"
              >
                Browse Repositories ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
