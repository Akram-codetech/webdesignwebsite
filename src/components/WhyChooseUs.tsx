import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { BadgeDollarSign, BadgeCheck, Headphones, Zap, type LucideIcon } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import TextReveal from './ui/TextReveal';

gsap.registerPlugin(ScrollTrigger);

const features: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
}> = [
  {
    icon: BadgeDollarSign,
    title: 'Affordable Pricing',
    description:
      'Premium quality without the premium price tag. Transparent pricing, no hidden fees.',
    accent: '#3157d5',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description:
      'From concept to launch in days, not months. Agile process, rapid iterations.',
    accent: '#6f59d9',
  },
  {
    icon: BadgeCheck,
    title: 'Premium Quality',
    description:
      'Every project meets international design standards. No compromises on quality.',
    accent: '#c45a8a',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description:
      "Round-the-clock support for your peace of mind. We're always just a message away.",
    accent: '#3157d5',
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number];
  index: number;
}) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ x: 48, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group rounded-[24px] border border-slate-200 bg-white p-4 sm:p-5 shadow-[0_16px_40px_rgba(17,24,39,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_54px_rgba(17,24,39,0.1)] sm:p-5 lg:p-6"
    >
      <div className="flex items-start gap-4">
        <div
          className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105"
          style={{ background: `${feature.accent}12`, borderColor: `${feature.accent}24` }}
        >
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: feature.accent }} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <h4 className="mb-1.5 font-heading text-base sm:text-lg font-extrabold tracking-[-0.03em] text-text-primary">
            {feature.title}
          </h4>
          <p className="text-sm leading-7 text-text-secondary">{feature.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!leftRef.current) return;

      const missionText = leftRef.current.querySelector('.mission-text');
      if (missionText) {
        gsap.from(missionText, {
          x: -44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="section-y relative overflow-hidden bg-[#fbfaf7]"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_50%_at_12%_35%,rgba(49,87,213,0.07),transparent_62%),radial-gradient(ellipse_50%_45%_at_86%_64%,rgba(196,90,138,0.055),transparent_62%)]" />

      <div className="section-shell relative z-10">
        <SectionHeader
          label="Why Us"
          title="Why Choose WebDesign & DigitalSolutions"
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-14 lg:items-stretch">
          <div ref={leftRef} className="space-y-7">
            <TextReveal
              as="h3"
              className="font-heading text-2xl font-extrabold leading-[1.08] tracking-[-0.045em] text-text-primary text-balance sm:text-3xl sm:text-4xl lg:text-5xl"
            >
              We deliver premium websites at prices India can afford.
            </TextReveal>

            <p className="mission-text max-w-xl text-sm leading-relaxed text-text-secondary text-pretty sm:text-base sm:leading-8 sm:text-lg">
              At WebDesign & DigitalSolutions, we believe that exceptional
              digital experiences shouldn&apos;t be a luxury. Our mission is to
              empower businesses across India - from ambitious startups to
              established enterprises - with world-class websites that drive
              real results. We combine cutting-edge technology, stunning design,
              and strategic thinking to create digital products that don&apos;t
              just look beautiful - they perform beautifully.
            </p>

            <div className="grid grid-cols-3 gap-2 pt-2 sm:gap-3 lg:gap-4">
              {[
                { value: '100+', label: 'Projects' },
                { value: '50+', label: 'Happy Clients' },
                { value: '99%', label: 'Satisfaction' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ y: 24, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.2 + i * 0.08 }}
                  className="rounded-xl border border-slate-200 bg-white/75 p-3 shadow-[0_12px_30px_rgba(17,24,39,0.05)] sm:rounded-2xl sm:p-4"
                >
                  <div className="font-heading text-lg sm:text-2xl font-extrabold tracking-[-0.05em] text-text-primary md:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[0.65rem] sm:text-xs font-semibold text-text-secondary sm:text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
