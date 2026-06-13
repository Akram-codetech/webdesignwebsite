import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlowCardProps {
  children: ReactNode;
  glowColor?: 'blue' | 'violet' | 'pink';
  className?: string;
  delay?: number;
}

const glowColorMap = {
  blue: {
    shadow: 'rgba(49, 87, 213, 0.08)',
    shadowHover: 'rgba(49, 87, 213, 0.14)',
    border: 'rgba(49, 87, 213, 0.2)',
    spotlight: 'rgba(49, 87, 213, 0.08)',
  },
  violet: {
    shadow: 'rgba(111, 89, 217, 0.08)',
    shadowHover: 'rgba(111, 89, 217, 0.14)',
    border: 'rgba(111, 89, 217, 0.2)',
    spotlight: 'rgba(111, 89, 217, 0.08)',
  },
  pink: {
    shadow: 'rgba(196, 90, 138, 0.08)',
    shadowHover: 'rgba(196, 90, 138, 0.14)',
    border: 'rgba(196, 90, 138, 0.2)',
    spotlight: 'rgba(196, 90, 138, 0.08)',
  },
};

export default function GlowCard({
  children,
  glowColor = 'blue',
  className = '',
  delay = 0,
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const colors = glowColorMap[glowColor];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative h-full w-full rounded-[24px] overflow-hidden group ${className}`}
      style={{
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(255,255,255,0.88))',
        border: `1px solid ${isHovered ? colors.border : 'rgba(17, 24, 39, 0.08)'}`,
        boxShadow: isHovered
          ? `0 1px 3px ${colors.shadow}, 0 18px 42px ${colors.shadowHover}, 0 34px 76px rgba(17,24,39,0.07)`
          : '0 1px 2px rgba(17,24,39,0.04), 0 18px 46px rgba(17,24,39,0.06)',
        transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
        transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }}
    >
      {/* Mouse-following subtle spotlight */}
      {isHovered && (
        <div
          className="absolute pointer-events-none z-0 transition-opacity duration-300"
          style={{
            left: mousePos.x - 150,
            top: mousePos.y - 150,
            width: 300,
            height: 300,
            background: `radial-gradient(circle, ${colors.spotlight} 0%, transparent 70%)`,
            opacity: 0.6,
            filter: 'blur(40px)',
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
