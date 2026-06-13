import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import TextReveal from './ui/TextReveal';
import MagneticButton from './ui/MagneticButton';

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="cta" ref={sectionRef} className="relative overflow-hidden bg-[#fbfaf7] py-16 sm:py-20 lg:py-28">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[36px] border border-slate-200 bg-[linear-gradient(135deg,#ffffff,#f4f0e8)] px-5 py-12 sm:px-8 sm:py-14 lg:px-16 lg:py-20 text-center shadow-[0_24px_70px_rgba(17,24,39,0.1)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(49,87,213,0.12),transparent_24rem),radial-gradient(circle_at_78%_74%,rgba(196,90,138,0.1),transparent_24rem)]" />

          <div className="relative z-10 mx-auto max-w-4xl">
            <TextReveal
              as="h2"
              className="font-heading text-3xl font-extrabold leading-[1.04] tracking-[-0.055em] text-text-primary text-balance sm:text-4xl md:text-5xl lg:text-7xl"
            >
              Ready to Transform Your Digital Presence?
            </TextReveal>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mx-auto mt-5 sm:mt-6 max-w-2xl text-sm sm:text-lg leading-relaxed sm:leading-8 text-text-secondary lg:text-xl"
            >
              Join <span className="font-bold text-neon-blue">50+ businesses</span>{' '}
              across India who trusted us with their digital journey.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mt-7 sm:mt-10 flex flex-col sm:block"
            >
              <MagneticButton href="#contact" className="w-full sm:w-auto px-7 py-3.5 sm:px-9 sm:py-4 text-sm sm:text-base text-center">
                Start Your Project Today
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-6 text-sm text-text-secondary"
            >
              Or drop us a mail at{' '}
              <a
                href="mailto:tnwebdesigners@gmail.com"
                className="font-bold text-text-primary underline decoration-neon-blue/25 underline-offset-4 transition-colors hover:text-neon-blue"
              >
                tnwebdesigners@gmail.com
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
