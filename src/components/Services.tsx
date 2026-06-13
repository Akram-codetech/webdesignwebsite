import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code,
  ShoppingCart,
  Search,
  Palette,
  Fingerprint,
  Shield,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import GlowCard from './ui/GlowCard';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Code,
    title: 'Custom Web Design',
    description:
      "Bespoke designs that capture your brand's essence. Every pixel crafted with purpose.",
    glowColor: 'blue' as const,
    iconBg: 'linear-gradient(135deg, #3157d5, #6f8df2)',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description:
      'Powerful online stores that convert visitors into customers. Built to scale.',
    glowColor: 'violet' as const,
    iconBg: 'linear-gradient(135deg, #6f59d9, #9b8df0)',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description:
      'Dominate search rankings. Data-driven strategies for organic growth.',
    glowColor: 'pink' as const,
    iconBg: 'linear-gradient(135deg, #c45a8a, #e59ab8)',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Intuitive interfaces that users love. Research-backed, human-centered design.',
    glowColor: 'blue' as const,
    iconBg: 'linear-gradient(135deg, #0f8ea3, #3157d5)',
  },
  {
    icon: Fingerprint,
    title: 'Brand Identity',
    description:
      'Complete brand systems from logo to guidelines. Make your mark unforgettable.',
    glowColor: 'violet' as const,
    iconBg: 'linear-gradient(135deg, #4864d8, #6f59d9)',
  },
  {
    icon: Shield,
    title: 'Website Maintenance',
    description:
      'Keep your site fast, secure, and updated. 24/7 monitoring and support.',
    glowColor: 'pink' as const,
    iconBg: 'linear-gradient(135deg, #c45a8a, #d88b55)',
  },
];

export default function Services() {
  const orbsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!orbsRef.current) return;
      const orbs = orbsRef.current.querySelectorAll('.aurora-orb');

      orbs.forEach((orb, i) => {
        gsap.to(orb, {
          y: i % 2 === 0 ? -50 : 50,
          x: i % 2 === 0 ? 24 : -24,
          duration: 7 + i * 2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      });
    },
    { scope: orbsRef }
  );

  return (
    <section id="services" className="section-y relative overflow-hidden bg-white">
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div ref={orbsRef} className="absolute inset-0 pointer-events-none">
        <div className="aurora-orb absolute left-[5%] top-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(49,87,213,0.055),transparent_70%)] opacity-70 blur-[80px]" />
        <div className="aurora-orb absolute right-[5%] top-[50%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(111,89,217,0.045),transparent_70%)] opacity-70 blur-[80px]" />
        <div className="aurora-orb absolute bottom-[5%] left-[30%] h-[350px] w-[350px] rounded-full bg-[radial-gradient(circle,rgba(196,90,138,0.04),transparent_70%)] opacity-70 blur-[80px]" />
      </div>

      <div className="section-shell relative z-10">
        <SectionHeader
          label="What We Offer"
          title="Services That Transform"
          description="Comprehensive digital solutions engineered to elevate your brand, captivate your audience, and accelerate your growth in the digital landscape."
        />

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <GlowCard
                key={service.title}
                glowColor={service.glowColor}
                delay={index * 0.08}
                className="h-full"
              >
                <div className="flex h-full flex-col p-5 sm:p-6 lg:p-8 justify-between">
                  <div>
                    <div className="relative mb-5 sm:mb-7 inline-block">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-400 group-hover:scale-105 sm:h-14 sm:w-14"
                        style={{ background: service.iconBg }}
                      >
                        <Icon className="h-6 w-6 text-white sm:h-7 sm:w-7" strokeWidth={1.8} />
                      </div>
                      <div
                        className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-30"
                        style={{ background: service.iconBg, filter: 'blur(25px)' }}
                      />
                    </div>

                    <h3 className="mb-2 font-heading text-lg font-extrabold tracking-[-0.03em] text-text-primary sm:mb-3 sm:text-xl break-words">
                      {service.title}
                    </h3>

                    <p className="mb-4 text-sm leading-relaxed text-text-secondary sm:mb-6 break-words">
                      {service.description}
                    </p>
                  </div>

                  <a
                    href="#contact"
                    className="group/link inline-flex items-center gap-2 py-1 text-sm font-bold text-neon-blue transition-all duration-300 mt-auto self-start"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </a>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
