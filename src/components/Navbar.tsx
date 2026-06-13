import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

function NavLink({
  label,
  href,
  isActive,
  onClick,
}: {
  label: string;
  href: string;
  isActive: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`relative inline-flex min-w-[4.5rem] items-center justify-center rounded-full px-3.5 py-2 text-sm font-semibold tracking-[-0.01em] transition-all duration-300 ${
        isActive
          ? 'bg-text-primary text-white shadow-[0_10px_24px_rgba(17,24,39,0.14)]'
          : 'text-text-secondary hover:bg-white hover:text-text-primary hover:shadow-[0_8px_18px_rgba(17,24,39,0.06)]'
      }`}
    >
      {label}
    </a>
  );
}

function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="relative h-5 w-6">
      <span
        className={`absolute left-0 top-1 h-[2px] w-full rounded-full bg-text-primary transition-all duration-300 ${
          isOpen ? 'top-2.5 rotate-45' : ''
        }`}
      />
      <span
        className={`absolute left-0 top-2.5 h-[2px] w-full rounded-full bg-text-primary transition-all duration-300 ${
          isOpen ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <span
        className={`absolute left-0 top-4 h-[2px] w-full rounded-full bg-text-primary transition-all duration-300 ${
          isOpen ? 'top-2.5 -rotate-45' : ''
        }`}
      />
    </div>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const observerRefs = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 28);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'portfolio', 'process', 'contact'];

    observerRefs.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.28, rootMargin: '-96px 0px -48% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRefs.current?.observe(el);
    });

    return () => observerRefs.current?.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const closeMobile = useCallback(() => setIsMobileOpen(false), []);

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4 md:px-6">
        <div
          className={`mx-auto grid h-14 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 rounded-full px-3 transition-all duration-500 sm:h-16 sm:px-4 md:px-5 ${
            isScrolled
              ? 'glass-strong shadow-[0_16px_40px_rgba(17,24,39,0.08)]'
              : 'bg-white/55 backdrop-blur-md'
          }`}
        >
          <a href="#home" className="group flex min-w-0 items-center gap-2 sm:gap-3 shrink">
            <img
              src="/logo.png"
              alt="WebDesign & DigitalSolutions"
              className="h-8 sm:h-10 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="hidden sm:block truncate font-heading text-sm font-extrabold tracking-[-0.03em] text-text-primary lg:text-base max-w-[150px] md:max-w-[270px]">
              WebDesign <span className="font-semibold text-text-secondary">&</span> DigitalSolutions
            </span>
          </a>

          <div className="hidden min-w-0 items-center justify-center lg:flex">
            <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-surface-light/75 p-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  isActive={activeSection === link.href.replace('#', '')}
                />
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="group hidden shrink-0 min-h-11 items-center gap-2 rounded-full bg-text-primary px-4 py-2.5 font-heading text-xs font-bold text-white shadow-[0_14px_28px_rgba(17,24,39,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-neon-blue hover:shadow-[0_18px_40px_rgba(49,87,213,0.24)] sm:px-5 sm:text-sm lg:inline-flex"
          >
            Get Started
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>

          <button
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="relative z-[60] rounded-full border border-slate-200 bg-white p-2.5 sm:p-3 shadow-[0_10px_24px_rgba(17,24,39,0.08)] lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={isMobileOpen}
          >
            <HamburgerIcon isOpen={isMobileOpen} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-[55] overflow-y-auto bg-[#fbfaf7]/95 px-5 pt-24 pb-10 sm:px-6 sm:pt-28 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeMobile}
            role="dialog"
            aria-modal="true"
          >
            <div className="mx-auto flex h-full max-w-md flex-col" onClick={(event) => event.stopPropagation()}>
              <div className="space-y-2">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={closeMobile}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: i * 0.045, duration: 0.32 }}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 sm:px-5 sm:py-4 font-heading text-xl sm:text-2xl font-extrabold tracking-[-0.04em] ${
                      activeSection === link.href.replace('#', '')
                        ? 'border-text-primary bg-text-primary text-white'
                        : 'border-slate-200 bg-white text-text-primary'
                    }`}
                  >
                    {link.label}
                    <ArrowRight className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>

              <motion.a
                href="#contact"
                onClick={closeMobile}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.32 }}
                className="mt-5 inline-flex min-h-14 items-center justify-center rounded-full bg-neon-blue px-6 sm:px-7 font-heading text-base font-bold text-white shadow-[0_18px_40px_rgba(49,87,213,0.24)]"
              >
                Start a Project
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
