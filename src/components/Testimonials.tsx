import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

const testimonials = [
  {
    quote:
      'WebDesign & DigitalSolutions transformed our online presence completely. The design exceeded our expectations and the ROI has been incredible.',
    name: 'Rajesh Kumar',
    title: 'CEO',
    company: 'TechVentures India',
  },
  {
    quote:
      "Affordable doesn't mean compromise. They delivered a world-class e-commerce store that boosted our sales by 300%.",
    name: 'Priya Sharma',
    title: 'Founder',
    company: 'StyleBazaar',
  },
  {
    quote:
      'The attention to detail is unmatched. Every animation, every interaction feels premium. Best investment we made.',
    name: 'Arjun Patel',
    title: 'Director',
    company: 'CloudNine Solutions',
  },
  {
    quote:
      'From concept to launch in just 2 weeks. The speed and quality are both remarkable.',
    name: 'Meera Krishnan',
    title: 'Owner',
    company: 'Bloom Florals',
  },
  {
    quote:
      'Their SEO work put us on the first page of Google within 3 months. Traffic increased by 400%.',
    name: 'Vikram Singh',
    title: 'Marketing Head',
    company: 'GrowthPulse',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 120 : -120, opacity: 0, scale: 0.98 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -120 : 120, opacity: 0, scale: 0.98 }),
  };

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="section-y relative overflow-hidden bg-white"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_45%_at_50%_45%,rgba(111,89,217,0.065),transparent_65%)]" />

      <div className="section-shell relative z-10">
        <SectionHeader label="Testimonials" title="What Our Clients Say" />

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="relative mx-auto max-w-3xl lg:max-w-4xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative min-h-[26rem] sm:min-h-[22rem] md:min-h-[20rem]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 260, damping: 30 },
                  opacity: { duration: 0.25 },
                  scale: { duration: 0.3 },
                }}
                className="absolute inset-0 h-full w-full"
              >
                <div className="premium-card flex h-full flex-col items-center justify-center rounded-[32px] p-5 text-center sm:p-7 lg:p-10">
                  <Quote className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-neon-blue/20 mb-2" fill="currentColor" />

                  <p className="mt-2 sm:mt-4 text-lg sm:text-xl font-medium leading-relaxed tracking-[-0.02em] text-text-primary lg:text-2xl break-words w-full">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  <div className="mt-6 flex w-full items-center justify-center gap-4 text-left sm:mt-8">
                    <div className="flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#111827,#3157d5)] text-sm sm:text-lg font-extrabold text-white shadow-[0_14px_30px_rgba(49,87,213,0.2)]">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading text-base font-extrabold tracking-[-0.02em] text-text-primary truncate">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm font-medium text-text-secondary truncate">
                        {testimonial.title}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 sm:mt-8 flex items-center justify-center gap-5">
            <button
              onClick={prev}
              className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-text-secondary shadow-[0_10px_24px_rgba(17,24,39,0.06)] hover:-translate-y-0.5 hover:border-neon-blue/25 hover:text-neon-blue"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    i === current ? 'w-8 bg-neon-blue' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-text-secondary shadow-[0_10px_24px_rgba(17,24,39,0.06)] hover:-translate-y-0.5 hover:border-neon-blue/25 hover:text-neon-blue"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto mt-6 h-1 max-w-xs overflow-hidden rounded-full bg-slate-200">
            <motion.div
              key={current}
              className="h-full rounded-full bg-[linear-gradient(90deg,#3157d5,#6f59d9)]"
              initial={{ width: '0%' }}
              animate={{ width: isPaused ? undefined : '100%' }}
              transition={{ duration: 5, ease: 'linear' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
