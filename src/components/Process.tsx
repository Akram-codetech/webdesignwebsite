import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion, useInView } from 'framer-motion';
import { Compass, PenTool, Code2, Rocket } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We dive deep into your brand, audience, and goals to craft the perfect strategy.',
    icon: Compass,
    color: '#3157d5',
  },
  {
    number: '02',
    title: 'Design',
    description:
      "Our designers create stunning visuals that capture your brand's essence.",
    icon: PenTool,
    color: '#6f59d9',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'Clean, performant code brings your design to life with pixel-perfect precision.',
    icon: Code2,
    color: '#c45a8a',
  },
  {
    number: '04',
    title: 'Deploy',
    description:
      'Launch day! We ensure everything is perfect and provide ongoing support.',
    icon: Rocket,
    color: '#3157d5',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const stepsContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!timelineLineRef.current || !sectionRef.current) return;

      gsap.fromTo(
        timelineLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: stepsContainerRef.current,
            start: 'top 72%',
            end: 'bottom 52%',
            scrub: 0.5,
          },
        }
      );

      const stepCards = gsap.utils.toArray<HTMLElement>('.process-step-card');
      stepCards.forEach((card, i) => {
        gsap.from(card, {
          y: 42,
          opacity: 0,
          duration: 0.85,
          delay: i * 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (sectionRef.current && st.trigger && sectionRef.current.contains(st.trigger as Node)) {
            st.kill();
          }
        });
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-y relative overflow-hidden bg-[#fbfaf7]"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_0%_30%,rgba(49,87,213,0.07),transparent_26rem),radial-gradient(circle_at_100%_70%,rgba(111,89,217,0.06),transparent_26rem)]" />

      <div className="section-shell relative z-10">
        <SectionHeader label="Our Process" title="How We Build Magic" />

        <div ref={stepsContainerRef} className="relative mt-8 sm:mt-10">
          <div className="absolute bottom-0 left-5 sm:left-6 top-0 w-px lg:left-1/2 lg:-translate-x-1/2">
            <div className="absolute inset-0 w-px bg-slate-200" />
            <div
              ref={timelineLineRef}
              className="absolute left-0 top-0 h-full w-px origin-top"
              style={{
                background: 'linear-gradient(180deg, #3157d5, #6f59d9, #c45a8a)',
                boxShadow: '0 0 18px rgba(49, 87, 213, 0.18)',
              }}
            />
          </div>

          <div className="relative space-y-6 sm:space-y-8 lg:space-y-12">
            {steps.map((step, index) => (
              <ProcessStep key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProcessStepProps {
  step: (typeof steps)[number];
  index: number;
}

function ProcessStep({ step, index }: ProcessStepProps) {
  const Icon = step.icon;
  const isEven = index % 2 === 0;
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { margin: '-35% 0px -35% 0px' });

  return (
    <div className="relative grid gap-6 pl-14 sm:pl-20 lg:grid-cols-[1fr_5rem_1fr] lg:items-center lg:gap-8 lg:pl-0">
      <div
        className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 font-heading text-sm font-extrabold transition-all duration-500 sm:left-4 sm:h-12 sm:w-12 lg:relative lg:col-start-2 lg:top-auto lg:justify-self-center"
        style={{
          background: isInView ? step.color : '#fff',
          borderColor: isInView ? step.color : 'rgba(17,24,39,0.1)',
          boxShadow: isInView ? `0 14px 34px ${step.color}34` : '0 10px 24px rgba(17,24,39,0.06)',
          color: isInView ? '#fff' : '#667085',
        }}
      >
        {step.number}
      </div>

      <div className={`${isEven ? 'lg:col-start-1 lg:pr-12' : 'lg:col-start-3 lg:pl-12'} w-full`}>
        <motion.div
          ref={cardRef}
          className="process-step-card premium-card group rounded-[24px] p-5 sm:p-6 lg:p-8"
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        >
          <div className="flex items-start gap-4 sm:gap-5 flex-col sm:flex-row">
            <div
              className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl border"
              style={{
                background: `${step.color}12`,
                borderColor: `${step.color}24`,
              }}
            >
              <Icon className="h-6 w-6" style={{ color: step.color }} />
            </div>

            <div>
              <h3 className="mb-2 font-heading text-lg sm:text-xl font-extrabold tracking-[-0.03em] text-text-primary lg:text-2xl break-words">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-text-secondary lg:text-base break-words">
                {step.description}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className={`${isEven ? 'hidden lg:block lg:col-start-3' : 'hidden lg:block lg:col-start-1'}`} />
    </div>
  );
}
