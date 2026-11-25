import { useEffect, useRef, useState, useCallback } from 'react';

const SneakerCursor = () => {
  const cursorRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const prevRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const animate = useCallback(() => {
    const lerp = 0.15;
    const prev = posRef.current;
    posRef.current = {
      x: prev.x + (targetRef.current.x - prev.x) * lerp,
      y: prev.y + (targetRef.current.y - prev.y) * lerp,
    };

    velocityRef.current = {
      x: posRef.current.x - prevRef.current.x,
      y: posRef.current.y - prevRef.current.y,
    };
    prevRef.current = { ...posRef.current };

    if (cursorRef.current) {
      const rotation = Math.atan2(velocityRef.current.y, velocityRef.current.x) * (180 / Math.PI);
      const speed = Math.sqrt(
        velocityRef.current.x ** 2 + velocityRef.current.y ** 2
      );
      const rotateAmount = speed > 0.5 ? rotation * 0.3 : 0;

      cursorRef.current.style.left = `${posRef.current.x - 16}px`;
      cursorRef.current.style.top = `${posRef.current.y - 16}px`;
      cursorRef.current.style.rotate = `${rotateAmount}deg`;
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    // Hide on touch devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || prefersReduced) return;

    setVisible(true);
    document.body.style.cursor = 'none';

    const handleMouseMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseDown = () => setClicking(true);
    const handleMouseUp = () => setClicking(false);

    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-hoverable]');
      if (target) setHovering(true);
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('[data-hoverable]');
      if (target) setHovering(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  if (!visible) return null;

  return (
    <div
      ref={cursorRef}
      className={`sneaker-cursor ${clicking ? 'clicking' : ''} ${hovering ? 'hovering' : ''}`}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Simple sneaker side-profile silhouette */}
        <path
          d="M4 22 C4 22 4 18 6 16 C8 14 10 14 12 13 C14 12 16 10 18 9 C20 8 22 8 24 8 C26 8 28 9 28 11 C28 13 28 15 28 17 C28 19 28 20 28 22 L4 22 Z"
          stroke="#CDFF00"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="rgba(205, 255, 0, 0.12)"
        />
        {/* Sole */}
        <path
          d="M3 22 L29 22 C29 24 28 25 26 25 L6 25 C4 25 3 24 3 22 Z"
          stroke="#CDFF00"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="rgba(205, 255, 0, 0.18)"
        />
        {/* Lace detail */}
        <line x1="14" y1="12" x2="16" y2="10.5" stroke="#CDFF00" strokeWidth="1" opacity="0.6" />
        <line x1="16" y1="12.5" x2="18" y2="10" stroke="#CDFF00" strokeWidth="1" opacity="0.6" />
        <line x1="18" y1="13" x2="20" y2="10" stroke="#CDFF00" strokeWidth="1" opacity="0.6" />
      </svg>
    </div>
  );
};

export default SneakerCursor;
