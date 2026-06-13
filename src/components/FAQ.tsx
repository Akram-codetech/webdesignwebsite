import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

const faqItems = [
  {
    question: 'How much does a website cost?',
    answer:
      "Our websites start from Rs. 4,999 for basic sites and go up based on features and complexity. We believe premium design shouldn't cost a fortune.",
  },
  {
    question: 'How long does it take to build a website?',
    answer:
      'Most projects are completed within 1-3 weeks depending on complexity. We pride ourselves on fast delivery without compromising quality.',
  },
  {
    question: 'Do you offer website maintenance?',
    answer:
      'Yes! We offer comprehensive maintenance packages including updates, security monitoring, performance optimization, and 24/7 support.',
  },
  {
    question: 'Will my website be mobile-friendly?',
    answer:
      'Absolutely. Every website we build is fully responsive and optimized for all devices - mobile, tablet, laptop, and desktop.',
  },
  {
    question: 'Do you provide SEO services?',
    answer:
      'Yes, we offer both on-page and off-page SEO services. Every website comes with basic SEO optimization included.',
  },
  {
    question: 'Can you build e-commerce websites?',
    answer:
      'Yes! We build powerful e-commerce stores on platforms like Shopify, WooCommerce, and custom solutions with secure payment integration.',
  },
  {
    question: 'What technologies do you use?',
    answer:
      'We use modern technologies including React, Next.js, TypeScript, Node.js, WordPress, Shopify, and more - whatever best suits your project.',
  },
  {
    question: 'How do I get started?',
    answer:
      "Simply fill out our contact form or reach out via email/social media. We'll schedule a free consultation to discuss your project.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const toggle = (index: number) => setOpenIndex(openIndex === index ? null : index);

  return (
    <section id="faq" ref={sectionRef} className="section-y relative overflow-hidden bg-[#fbfaf7]">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_100%_10%,rgba(196,90,138,0.06),transparent_24rem),radial-gradient(circle_at_0%_90%,rgba(49,87,213,0.06),transparent_26rem)]" />

      <div className="section-shell relative z-10">
        <SectionHeader label="FAQ" title="Got Questions?" />

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-3 sm:gap-4 md:grid-cols-2 md:items-stretch">
          {faqItems.map((item, i) => (
            <FAQItem
              key={item.question}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
              isInView={isInView}
              delay={i * 0.055}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface FAQItemProps {
  item: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
  isInView: boolean;
  delay: number;
}

function FAQItem({ item, isOpen, onToggle, isInView, delay }: FAQItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`w-full overflow-hidden rounded-2xl border bg-white transition-all duration-300 sm:rounded-[22px] ${
        isOpen
          ? 'border-neon-blue/20 shadow-[0_18px_42px_rgba(49,87,213,0.1)]'
          : 'border-slate-200 shadow-[0_12px_30px_rgba(17,24,39,0.045)] hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(17,24,39,0.08)]'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-5 lg:p-6"
        aria-expanded={isOpen}
      >
        <span className={`pt-1 font-heading text-sm font-extrabold tracking-[-0.025em] break-words sm:text-base ${isOpen ? 'text-neon-blue' : 'text-text-primary'}`}>
          {item.question}
        </span>

        <span
          className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            isOpen
              ? 'border-neon-blue/20 bg-neon-blue/10 text-neon-blue'
              : 'border-slate-200 bg-surface-light text-text-secondary'
          }`}
        >
          <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
            {isOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Plus className="h-4 w-4 sm:h-5 sm:w-5" />}
          </motion.span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] },
              opacity: { duration: 0.22 },
            }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 sm:px-5 sm:pb-5 lg:px-6 lg:pb-6">
              <div className="mb-4 h-px bg-gradient-to-r from-neon-blue/20 to-transparent" />
              <p className="text-sm leading-relaxed text-text-secondary lg:text-base break-words">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
