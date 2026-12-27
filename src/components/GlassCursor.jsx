import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './GlassCursor.css';

const GlassCursor = () => {
  const cursorRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) return;

    setIsVisible(true);
    const cursor = cursorRef.current;

    const moveCursor = (e) => {
      if (!hasMoved) setHasMoved(true);
      if (!cursor) return;
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: 'power3.out',
      });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, input, textarea, [role="button"], .clickable-card')) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest('a, button, input, textarea, [role="button"], .clickable-card')) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [hasMoved]);

  if (!isVisible || !hasMoved) return null;

  return (
    <div ref={cursorRef} className={`glass-cursor ${isHovering ? 'hovering' : ''}`}>
      <div className="glass-cursor-inner">
        <div className="glass-cursor-reflection"></div>
      </div>
    </div>
  );
};

export default GlassCursor;
