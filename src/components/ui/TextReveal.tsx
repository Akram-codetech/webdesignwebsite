import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface TextRevealProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  mode?: 'letter' | 'word' | 'line';
  delay?: number;
}

export default function TextReveal({
  children,
  className = '',
  as: Tag = 'h2',
  mode = 'word',
  delay = 0,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const selector = mode === 'letter' ? '.char' : '.word';
      const elements = containerRef.current.querySelectorAll(selector);

      if (elements.length === 0) return;

      gsap.from(elements, {
        y: '100%',
        opacity: 0,
        rotateX: -10,
        stagger: mode === 'letter' ? 0.02 : mode === 'word' ? 0.05 : 0,
        duration: mode === 'letter' ? 0.6 : 0.8,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    },
    { scope: containerRef }
  );

  const renderContent = () => {
    const cleanText = children.trim().replace(/\s+/g, ' ');

    if (mode === 'letter') {
      const words = cleanText.split(' ');
      return (
        <span className="inline-flex flex-wrap gap-x-[0.3em] gap-y-0" style={{ perspective: 600 }}>
          {words.map((word, wi) => (
            <span key={wi} className="inline-flex" style={{ perspective: 600 }}>
              {word.split('').map((char, ci) => (
                <span
                  key={ci}
                  className="inline-block overflow-hidden"
                  style={{ transformOrigin: 'center bottom' }}
                >
                  <span className="char inline-block" style={{ transformOrigin: 'center bottom' }}>
                    {char}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </span>
      );
    }

    if (mode === 'word') {
      const words = cleanText.split(' ');
      return (
        <span className="inline-flex flex-wrap gap-x-[0.3em] gap-y-0" style={{ perspective: 600 }}>
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden" style={{ perspective: 600 }}>
              <span className="word inline-block" style={{ transformOrigin: 'center bottom' }}>
                {word}
              </span>
            </span>
          ))}
        </span>
      );
    }

    // line mode
    return (
      <span className="inline-block overflow-hidden" style={{ perspective: 600 }}>
        <span className="word inline-block" style={{ transformOrigin: 'center bottom' }}>
          {cleanText}
        </span>
      </span>
    );
  };

  return (
    <Tag ref={containerRef as any} className={className}>
      {renderContent()}
    </Tag>
  );
}
