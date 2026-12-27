import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import './Navbar.css';

const Navbar = ({ theme, onToggleTheme }) => {
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        gsap.to(navRef.current, { y: -100, duration: 0.25, ease: 'power2.inOut' });
      } else {
        gsap.to(navRef.current, { y: 0, duration: 0.25, ease: 'power2.inOut' });
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Publications', href: '#publications' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="navbar" ref={navRef}>
      <div className="navbar-container">
        <a href="#hero" className="navbar-logo">
          <span className="logo-dot" />
          <span>[ MRINMOY STUDIO ]</span>
        </a>

        <div className={`navbar-menu ${isOpen ? 'is-open' : ''}`}>
          <ul className="navbar-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} onClick={() => setIsOpen(false)}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <a
              href="https://github.com/mrinmoyp0"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-pill-btn"
            >
              GitHub ↗
            </a>
            <button
              type="button"
              className="nav-pill-btn theme-btn"
              onClick={onToggleTheme}
              title="Switch VeloBrowser Theme"
            >
              {theme === 'bone' ? '● Noir' : '○ Bone'}
            </button>
          </div>
        </div>

        <button
          className={`navbar-toggle ${isOpen ? 'is-active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
