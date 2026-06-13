import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Briefcase,
  SmilePlus,
  Users,
  Clock,
  type LucideIcon,
} from 'lucide-react';
import GlowCard from './ui/GlowCard';

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
  glowColor: 'blue' | 'violet' | 'pink';
  iconColor: string;
}

const STATS: StatItem[] = [
  {
    icon: Briefcase,
    value: 150,
    suffix: '+',
    label: 'Projects Delivered',
    glowColor: 'blue',
    iconColor: 'text-neon-blue',
  },
  {
    icon: SmilePlus,
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    glowColor: 'violet',
    iconColor: 'text-plasma-violet',
  },
  {
    icon: Users,
    value: 50,
    suffix: '+',
    label: 'Happy Clients',
    glowColor: 'pink',
    iconColor: 'text-aurora-pink',
  },
  {
    icon: Clock,
    value: 5,
    suffix: '+',
    label: 'Years Experience',
    glowColor: 'blue',
    iconColor: 'text-neon-blue',
  },
];

function StatCard({ stat, index }: { stat: StatItem; index: number }) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const suffixRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = stat.icon;

  useGSAP(() => {
    if (!numberRef.current || !suffixRef.current || !cardRef.current) return;

    const numEl = numberRef.current;
    const suffEl = suffixRef.current;

    // Card entrance stagger
    gsap.from(cardRef.current, {
      y: 60,
      opacity: 0,
      duration: 1,
      delay: index * 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
    });

    // Counter animation
    const obj = { value: 0 };
    gsap.to(obj, {
      value: stat.value,
      duration: 2.2,
      delay: 0.3 + index * 0.15,
      ease: 'power2.out',
      onUpdate: () => {
        numEl.textContent = Math.round(obj.value).toString();
      },
      onComplete: () => {
        // Animate suffix in
        gsap.to(suffEl, {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'back.out(2)',
        });
      },
      scrollTrigger: {
        trigger: cardRef.current,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
    });
  }, { scope: cardRef });

  return (
    <div ref={cardRef}>
      <GlowCard glowColor={stat.glowColor} className="h-full w-full" delay={index * 0.1}>
        <div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-3 sm:gap-4 p-5 text-center sm:p-6 lg:p-7">
          <div className={`rounded-2xl border border-slate-200 bg-surface-light p-3 ${stat.iconColor}`}>
            <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
          </div>

          <div className="flex items-baseline gap-0.5 justify-center w-full">
            <span
              ref={numberRef}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.06em] text-text-primary"
            >
              0
            </span>
            <span
              ref={suffixRef}
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.04em] text-neon-blue opacity-0 scale-50"
            >
              {stat.suffix}
            </span>
          </div>

          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-center text-text-secondary break-words max-w-full">
            {stat.label}
          </span>
        </div>
      </GlowCard>
    </div>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Clean up ScrollTrigger instances on unmount
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (sectionRef.current && st.trigger && sectionRef.current.contains(st.trigger as Node)) {
          st.kill();
        }
      });
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-y relative overflow-hidden bg-[#fbfaf7]"
    >
      <div className="hairline absolute left-0 right-0 top-0" />

      <div className="section-shell">
        <div className="mb-10 grid gap-4 sm:gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <span className="eyebrow w-fit">
            <span className="h-1.5 w-1.5 rounded-full bg-neon-blue" />
            Proven Outcomes
          </span>
          <p className="max-w-3xl text-lg leading-8 text-text-secondary lg:justify-self-end">
            We pair premium visuals with practical delivery, so businesses get sites
            that look sharp, load fast, and support real growth.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5 lg:auto-rows-fr">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
