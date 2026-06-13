import { useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import { Mail, ArrowUp, MapPin } from 'lucide-react';
import { InstagramIcon as Instagram, FacebookIcon as Facebook } from './ui/SocialIcons';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  'Web Design',
  'E-Commerce',
  'SEO',
  'UI/UX',
  'Branding',
  'Maintenance',
];

const socialIcons = [
  {
    icon: Instagram,
    href: 'https://www.instagram.com/webdesign_digitalsolutions/',
    label: 'Instagram',
    color: '#c45a8a',
  },
  {
    icon: Facebook,
    href: 'https://www.facebook.com/share/1GVZNeFxAy/',
    label: 'Facebook',
    color: '#6f59d9',
  },
  {
    icon: Mail,
    href: 'mailto:tnwebdesigners@gmail.com',
    label: 'Email',
    color: '#3157d5',
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, margin: '-50px' });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
  };

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative overflow-hidden border-t border-slate-200 bg-[#f2efe8]"
    >
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="section-shell relative z-10 py-10 sm:py-14 lg:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[1.35fr_0.75fr_0.75fr_1.1fr] lg:gap-10 lg:items-start"
        >
          <motion.div variants={itemVariants} className="space-y-5">
            <a href="#home" className="inline-flex items-center gap-2 sm:gap-3 shrink max-w-full">
              <img
                src="/logo.png"
                alt="WebDesign & DigitalSolutions"
                className="h-8 sm:h-10 md:h-12 w-auto shrink-0"
              />
              <span className="font-heading text-xs sm:text-sm md:text-base font-extrabold tracking-[-0.03em] text-text-primary truncate">
                WebDesign & DigitalSolutions
              </span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed sm:leading-7 text-text-secondary">
              We craft stunning, high-performance websites that transform
              businesses across India. Premium design, affordable pricing.
            </p>

            <div className="flex items-center gap-3 pt-1">
              {socialIcons.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-text-secondary shadow-[0_10px_24px_rgba(17,24,39,0.05)] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Icon className="h-4 w-4 transition-colors duration-300 group-hover:text-neon-blue" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <FooterList title="Quick Links" items={quickLinks} variants={itemVariants} />
          <FooterList
            title="Services"
            items={serviceLinks.map((label) => ({ label, href: '#services' }))}
            variants={itemVariants}
          />

          <motion.div variants={itemVariants}>
            <h4 className="mb-5 font-heading text-base font-extrabold tracking-[-0.02em] text-text-primary">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:tnwebdesigners@gmail.com"
                  className="flex items-center gap-3 break-words text-sm font-medium text-text-secondary transition-colors duration-300 hover:text-neon-blue"
                >
                  <Mail className="h-4 w-4 shrink-0 text-neon-blue" />
                  tnwebdesigners@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/webdesign_digitalsolutions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 break-words text-sm font-medium text-text-secondary transition-colors duration-300 hover:text-aurora-pink"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-aurora-pink" />
                  @webdesign_digitalsolutions
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/share/1GVZNeFxAy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 break-words text-sm font-medium text-text-secondary transition-colors duration-300 hover:text-plasma-violet"
                >
                  <Facebook className="h-4 w-4 shrink-0 text-plasma-violet" />
                  WebDesign & DigitalSolutions
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm font-medium text-text-secondary">
                <MapPin className="h-4 w-4 shrink-0 text-neon-blue" />
                Based in India
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-slate-200 px-4 py-4 sm:py-6">
        <div className="section-shell flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-center text-xs font-medium text-text-secondary sm:text-left"
          >
            (c) 2024 WebDesign & DigitalSolutions. Crafted with care in India.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.35, delay: 0.55 }}
            onClick={scrollToTop}
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-text-secondary shadow-[0_10px_24px_rgba(17,24,39,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:text-neon-blue sm:self-auto"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

function FooterList({
  title,
  items,
  variants,
}: {
  title: string;
  items: Array<{ label: string; href: string }>;
  variants: Variants;
}) {
  return (
    <motion.div variants={variants}>
      <h4 className="mb-5 font-heading text-base font-extrabold tracking-[-0.02em] text-text-primary">
        {title}
      </h4>
      <ul className="space-y-3">
        {items.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="group flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors duration-300 hover:text-neon-blue"
            >
              <span className="h-1 w-1 rounded-full bg-text-secondary/40 transition-all duration-300 group-hover:w-2 group-hover:bg-neon-blue" />
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
