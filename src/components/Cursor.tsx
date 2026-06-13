import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { gsap } from 'gsap';

const Cursor = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'text'>('default');
  const [isMobile, setIsMobile] = useState(true);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const dotX = useSpring(mouseX, { damping: 25, stiffness: 700, mass: 0.5 });
  const dotY = useSpring(mouseY, { damping: 25, stiffness: 700, mass: 0.5 });

  useEffect(() => {
    const checkMobile = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(window.innerWidth < 768 || hasTouch);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 4);
      mouseY.set(e.clientY - 4);

      if (ringRef.current) {
        gsap.to(ringRef.current, {
          x: e.clientX - 20,
          y: e.clientY - 20,
          duration: 0.6,
          ease: 'elastic.out(1, 0.75)',
          overwrite: 'auto',
        });
      }

      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isMobile, isVisible, mouseX, mouseY]);

  useEffect(() => {
    if (isMobile) return;

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const interactiveEl = target.closest('a, button, [role="button"], .cursor-hover');
      const textInputEl = target.closest('input[type="text"], input[type="email"], input[type="password"], input[type="search"], input[type="tel"], input[type="url"], textarea, [contenteditable="true"]');

      if (textInputEl) {
        setCursorState('text');
      } else if (interactiveEl) {
        setCursorState('hover');
      } else {
        setCursorState('default');
      }
    };

    const handlePointerOut = () => setCursorState('default');

    document.addEventListener('pointerover', handlePointerOver);
    document.addEventListener('pointerout', handlePointerOut);

    return () => {
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
    };
  }, [isMobile]);

  useEffect(() => {
    if (!ringRef.current || isMobile) return;

    const ringEl = ringRef.current;

    switch (cursorState) {
      case 'hover':
        gsap.to(ringEl, {
          scale: 1.5,
          borderColor: 'rgba(49, 87, 213, 0.45)',
          duration: 0.4,
          ease: 'power2.out',
        });
        break;
      case 'text':
        gsap.to(ringEl, {
          scale: 0.6,
          borderColor: 'rgba(49, 87, 213, 0.26)',
          duration: 0.4,
          ease: 'power2.out',
        });
        break;
      default:
        gsap.to(ringEl, {
          scale: 1,
          borderColor: 'rgba(15, 23, 42, 0.3)',
          duration: 0.4,
          ease: 'power2.out',
        });
        break;
    }
  }, [cursorState, isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          x: dotX,
          y: dotY,
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#3157d5',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: isVisible ? (cursorState === 'text' ? 0 : 1) : 0,
          scale: cursorState === 'hover' ? 1.2 : 1,
        }}
        transition={{
          opacity: { duration: 0.2 },
          scale: { type: 'spring', damping: 20, stiffness: 400 },
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid rgba(15, 23, 42, 0.3)',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.3s ease',
          willChange: 'transform',
        }}
      />
    </>
  );
};

export default Cursor;
