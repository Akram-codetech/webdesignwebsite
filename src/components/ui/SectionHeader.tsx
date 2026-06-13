import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({
  label,
  title,
  description,
  align = 'center',
}: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const labelEl = containerRef.current.querySelector('.section-label');
      const titleEl = containerRef.current.querySelector('.section-title');
      const descEl = containerRef.current.querySelector('.section-desc');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      if (labelEl) {
        tl.from(labelEl, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        });
      }

      if (titleEl) {
        tl.from(
          titleEl,
          {
            y: 50,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
          },
          labelEl ? '-=0.4' : '<'
        );
      }

      if (descEl) {
        tl.from(
          descEl,
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
          },
          titleEl ? '-=0.4' : '<'
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className={`mb-8 sm:mb-10 lg:mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      <div className="section-label eyebrow mb-3 sm:mb-4 lg:mb-5">
        <span className="h-1.5 w-1.5 rounded-full bg-neon-blue" />
        {label}
      </div>

      <h2 className={`section-title max-w-4xl font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-[1.04] tracking-[-0.045em] text-text-primary ${align === 'center' ? 'mx-auto' : ''}`}>
        {title}
      </h2>

      {description && (
        <p
          className={`section-desc mt-3 sm:mt-4 lg:mt-5 text-text-secondary text-base sm:text-lg max-w-2xl leading-8 font-body ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
