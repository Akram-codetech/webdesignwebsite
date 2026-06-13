import { useRef, useState, type FormEvent } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Mail, Loader2, Send, Phone, CheckCircle2, MapPin } from 'lucide-react';
import { InstagramIcon as Instagram, FacebookIcon as Facebook } from './ui/SocialIcons';
import SectionHeader from './ui/SectionHeader';
import { useMagnetic } from '../hooks/useMagnetic';

const businessTypes = [
  'E-Commerce',
  'Corporate',
  'Portfolio',
  'Blog',
  'Startup',
  'Restaurant',
  'Healthcare',
  'Education',
  'Other',
];

const budgetOptions = [
  'Under Rs. 5,000',
  'Rs. 5,000-Rs. 15,000',
  'Rs. 15,000-Rs. 30,000',
  'Rs. 30,000+',
];

const socialLinks = [
  {
    icon: Mail,
    label: 'tnwebdesigners@gmail.com',
    href: 'mailto:tnwebdesigners@gmail.com',
    color: '#3157d5',
  },
  {
    icon: Instagram,
    label: '@webdesign_digitalsolutions',
    href: 'https://www.instagram.com/webdesign_digitalsolutions/',
    color: '#c45a8a',
  },
  {
    icon: Facebook,
    label: 'WebDesign & DigitalSolutions',
    href: 'https://www.facebook.com/share/1GVZNeFxAy/',
    color: '#6f59d9',
  },
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  businessType: string;
  budget: string;
  description: string;
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    businessType: '',
    budget: '',
    description: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [shake, setShake] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '56408bb7-b3b3-4579-8eb4-c2227d14b6c5',
          subject: `New Project Inquiry from ${formData.name}`,
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          business_type: formData.businessType,
          budget: formData.budget,
          project_description: formData.description,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus('success');
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setStatus('error');
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      businessType: '',
      budget: '',
      description: '',
    });
    setStatus('idle');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-y relative overflow-hidden bg-white"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_10%_16%,rgba(49,87,213,0.075),transparent_24rem),radial-gradient(circle_at_92%_80%,rgba(111,89,217,0.06),transparent_24rem)]" />

      <div className="section-shell relative z-10">
        <SectionHeader
          label="Get In Touch"
          title="Let's Build Something Amazing"
        />

        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -34 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="space-y-7"
          >
            <div className="premium-card rounded-[28px] p-5 sm:p-6 lg:p-8">
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold leading-tight tracking-[-0.045em] text-text-primary">
                Ready to transform your digital presence?
              </h3>
              <p className="mt-4 text-base leading-8 text-text-secondary">
                Let&apos;s discuss your project over a quick call or email. We&apos;re
                passionate about turning your vision into a stunning digital
                experience. Every conversation starts with a{' '}
                <span className="font-bold text-neon-blue">free consultation</span>.
              </p>
            </div>

            <div className="space-y-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-[0_12px_30px_rgba(17,24,39,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(17,24,39,0.08)]"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border"
                      style={{ background: `${link.color}12`, borderColor: `${link.color}24` }}
                    >
                      <Icon className="h-5 w-5" style={{ color: link.color }} />
                    </div>
                    <span className="min-w-0 break-words text-sm font-semibold text-text-secondary transition-colors duration-300 group-hover:text-text-primary lg:text-base">
                      {link.label}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="rounded-[24px] border border-slate-200 bg-[#fbfaf7] p-5 sm:p-6">
              <div className="flex items-center gap-3 text-text-primary">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_rgba(17,24,39,0.06)]">
                  <MapPin className="h-5 w-5 text-neon-blue" />
                </div>
                <div>
                  <div className="font-heading font-extrabold tracking-[-0.02em]">Based in India</div>
                  <div className="text-sm text-text-secondary">Serving businesses across the country</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 34 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.28 }}
          >
            <div className="premium-card relative overflow-hidden rounded-[32px] p-4 sm:p-6 lg:p-8">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <SuccessState onReset={resetForm} />
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className={`relative z-10 space-y-5 ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Field label="Your Name" htmlFor="name">
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Akram Khan"
                        required
                        className="premium-field px-4 py-3.5 text-sm"
                      />
                    </Field>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field label="Phone Number" htmlFor="phone">
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary/55" />
                          <input
                            id="phone"
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            required
                            className="premium-field py-3.5 pl-10 pr-4 text-sm"
                          />
                        </div>
                      </Field>

                      <Field label="Email Address" htmlFor="email">
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary/55" />
                          <input
                            id="email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            required
                            className="premium-field py-3.5 pl-10 pr-4 text-sm"
                          />
                        </div>
                      </Field>
                    </div>

                    <Field label="Business Type" htmlFor="businessType">
                      <select
                        id="businessType"
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        required
                        className="premium-field cursor-pointer appearance-none px-4 py-3.5 text-sm"
                        style={{
                          color: formData.businessType ? '#111827' : 'rgba(102,112,133,0.75)',
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23667085' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 14px center',
                        }}
                      >
                        <option value="" disabled>
                          Select a business type
                        </option>
                        {businessTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <div>
                      <span className="mb-3 block text-xs font-bold uppercase tracking-[0.12em] text-text-secondary break-words">
                        Project Budget
                      </span>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
                        {budgetOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, budget: option }))}
                            className={`w-full rounded-xl border px-3 py-2.5 text-left text-sm font-bold transition-all duration-300 sm:rounded-2xl sm:px-4 sm:py-3 ${
                              formData.budget === option
                                ? 'border-neon-blue/35 bg-neon-blue/10 text-neon-blue shadow-[0_12px_26px_rgba(49,87,213,0.1)]'
                                : 'border-slate-200 bg-white text-text-secondary hover:border-slate-300 hover:text-text-primary'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <Field label="Project Details" htmlFor="description">
                      <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Tell us what you want to build, the business goal, and any timeline you have in mind."
                        rows={4}
                        className="premium-field resize-none px-4 py-3.5 text-sm leading-relaxed w-full"
                      />
                    </Field>

                    <AnimatePresence>
                      {status === 'error' && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600 break-words"
                        >
                          Something went wrong. Please try again or email us directly.
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <SubmitButton isLoading={status === 'loading'} />
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block w-full">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-text-secondary break-words">
        {label}
      </span>
      <div className="w-full">
        {children}
      </div>
    </label>
  );
}

function SubmitButton({ isLoading }: { isLoading: boolean }) {
  const { ref, handleMouseMove, handleMouseLeave } = useMagnetic(0.2);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative inline-flex min-h-12 sm:min-h-14 w-full items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#111827,#3157d5_58%,#6f59d9)] px-6 py-3 sm:px-8 sm:py-4 font-heading text-sm font-bold text-white shadow-[0_18px_42px_rgba(49,87,213,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_56px_rgba(49,87,213,0.32)] ${isLoading ? 'pointer-events-none opacity-75' : ''}`}
    >
      <button
        type="submit"
        disabled={isLoading}
        className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
      />
      <span className="absolute inset-0 translate-x-[-110%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-[110%]" />
      <span className="relative z-10">
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <Send className="h-4 w-4" />
            Send Message
          </span>
        )}
      </span>
    </div>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative z-10 flex min-h-[560px] flex-col items-center justify-center py-12 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
        className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-neon-blue/10 text-neon-blue"
      >
        <CheckCircle2 className="h-11 w-11" strokeWidth={1.8} />
      </motion.div>

      <h3 className="font-heading text-3xl font-extrabold tracking-[-0.045em] text-text-primary">
        Thank You!
      </h3>

      <p className="mt-3 max-w-sm text-base leading-7 text-text-secondary">
        We&apos;ll get back to you within 24 hours.
      </p>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        onClick={onReset}
        className="mt-8 rounded-full border border-neon-blue/20 bg-neon-blue/10 px-6 py-3 font-heading text-sm font-bold text-neon-blue transition-all duration-300 hover:-translate-y-0.5 hover:bg-neon-blue hover:text-white"
      >
        Send Another Message
      </motion.button>
    </motion.div>
  );
}
