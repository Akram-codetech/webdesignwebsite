import { useRef, useState, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  category: string;
  techStack: string;
  gradient: string;
  accentColor: string;
  image?: string;
  link?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Infinity Bioenergy',
    category: 'Corporate Website',
    techStack: 'React / Clean Energy',
    gradient: 'linear-gradient(135deg, #e8f5e9, #c8e6c9 48%, #a5d6a7)',
    accentColor: '#2e7d32',
    image: 'https://image.thum.io/get/width/1200/crop/800/https://infinitybioenergy.com.au/',
    link: 'https://infinitybioenergy.com.au/',
  },
  {
    id: 2,
    title: 'V3 Dental Clinic',
    category: 'Healthcare Website',
    techStack: 'Next.js / Booking',
    gradient: 'linear-gradient(135deg, #e3f2fd, #bbdefb 48%, #90caf9)',
    accentColor: '#1565c0',
    image: 'https://image.thum.io/get/width/1200/crop/800/https://www.v3dentalclinic.com/',
    link: 'https://www.v3dentalclinic.com/',
  },
  {
    id: 3,
    title: 'FitPulse',
    category: 'Landing Page',
    techStack: 'React / GSAP',
    gradient: 'linear-gradient(135deg, #e9fbf7, #dff3ff 48%, #e8efff)',
    accentColor: '#0f8ea3',
  },
  {
    id: 4,
    title: 'CloudKitchen Pro',
    category: 'Full-Stack Platform',
    techStack: 'Full-stack',
    gradient: 'linear-gradient(135deg, #fff6df, #ffe8cc 48%, #fff1e5)',
    accentColor: '#d88b55',
  },
  {
    id: 5,
    title: 'Artisan Crafts',
    category: 'E-Commerce Marketplace',
    techStack: 'E-commerce',
    gradient: 'linear-gradient(135deg, #f2edff, #f9e7f1 48%, #fff1f7)',
    accentColor: '#6f59d9',
  },
  {
    id: 6,
    title: 'MindSpace',
    category: 'Mobile-First App',
    techStack: 'Mobile-first design',
    gradient: 'linear-gradient(135deg, #eafaf3, #e5efff 48%, #f1f5ff)',
    accentColor: '#3157d5',
  },
];

function ProjectPreview({ project }: { project: Project }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!previewRef.current) return;
    const rect = previewRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (y - 0.5) * -7,
      rotateY: (x - 0.5) * 7,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  return (
    <div className="w-full" style={{ perspective: 1000 }}>
      {project.link ? (
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="block w-full">
          <div
            ref={previewRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group/preview relative aspect-[1.1/1] xs:aspect-[1.25/1] sm:aspect-[16/10] overflow-hidden rounded-[28px] border border-white/80 p-0 sm:p-0 shadow-[0_22px_58px_rgba(17,24,39,0.12)]"
            style={{
              background: project.gradient,
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 0.22s ease-out, box-shadow 0.35s ease',
              transformStyle: 'preserve-3d',
            }}
          >
            {project.image ? (
              <img src={project.image} alt={project.title} className="w-full h-full object-cover rounded-[28px] transition-transform duration-500 group-hover/preview:scale-105" />
            ) : null}
          </div>
        </a>
      ) : (
        <div
          ref={previewRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="group/preview relative aspect-[1.1/1] xs:aspect-[1.25/1] sm:aspect-[16/10] overflow-hidden rounded-[28px] border border-white/80 p-3 sm:p-4 shadow-[0_22px_58px_rgba(17,24,39,0.12)]"
          style={{
            background: project.gradient,
            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            transition: 'transform 0.22s ease-out, box-shadow 0.35s ease',
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.9),transparent_28%),radial-gradient(circle_at_76%_68%,rgba(255,255,255,0.7),transparent_30%)]" />

          <div className="relative flex h-full flex-col rounded-[20px] border border-white/70 bg-white/72 p-3 sm:p-4 shadow-[0_14px_32px_rgba(17,24,39,0.08)] backdrop-blur-md transition-transform duration-500 group-hover/preview:-translate-y-1">
            <div className="mb-3 sm:mb-5 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b5e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f4bd4f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#58c56d]" />
              <span className="ml-2 h-5 flex-1 rounded-full bg-white" />
            </div>

            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-[0.85fr_1.15fr] sm:gap-4">
              <div className="space-y-2.5 sm:space-y-3">
                <div className="h-2.5 w-12 rounded-full sm:h-3 sm:w-16" style={{ background: `${project.accentColor}33` }} />
                <div className="h-5 w-full max-w-[110px] rounded-full bg-text-primary sm:h-7 sm:max-w-[150px]" />
                <div className="h-2.5 w-3/4 rounded-full bg-slate-200 sm:h-3" />
                <div className="h-2.5 w-2/3 rounded-full bg-slate-200 sm:h-3" />
                <div
                  className="mt-3 h-7 w-20 rounded-full sm:mt-5 sm:h-9 sm:w-28"
                  style={{ background: project.accentColor }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <div className="rounded-xl sm:rounded-2xl bg-white shadow-[0_10px_24px_rgba(17,24,39,0.08)]" />
                <div className="rounded-xl sm:rounded-2xl bg-white/70" />
                <div className="col-span-2 rounded-xl sm:rounded-2xl bg-white/85 shadow-[0_10px_24px_rgba(17,24,39,0.06)]" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const isEven = index % 2 === 0;
  const numberStr = String(project.id).padStart(2, '0');

  useGSAP(
    () => {
      if (!rowRef.current) return;
      gsap.from(rowRef.current, {
        y: 48,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rowRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    },
    { scope: rowRef }
  );

  return (
    <div ref={rowRef}>
      <div
        className={`grid items-center gap-6 sm:gap-8 py-8 sm:py-10 lg:grid-cols-2 lg:gap-14 lg:py-16 ${
          isEven ? '' : 'lg:[&>div:first-child]:order-2'
        }`}
      >
        <div className={isEven ? 'lg:text-left' : 'lg:text-right'}>
          <span
            className="font-heading text-5xl sm:text-7xl font-extrabold tracking-[-0.08em] text-transparent sm:text-8xl lg:text-9xl"
            style={{ WebkitTextStroke: `1px ${project.accentColor}28`, lineHeight: 1 }}
          >
            {numberStr}
          </span>

          <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold tracking-[-0.045em] text-text-primary sm:text-4xl">
            {project.title}
          </h3>

          <div
            className={`mt-5 flex flex-wrap items-center gap-3 ${
              isEven ? 'lg:justify-start' : 'lg:justify-end'
            }`}
          >
            <span
              className="rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em]"
              style={{
                color: project.accentColor,
                background: `${project.accentColor}12`,
                border: `1px solid ${project.accentColor}24`,
              }}
            >
              {project.category}
            </span>
            <span className="text-sm font-semibold text-text-secondary">
              {project.techStack}
            </span>
          </div>

          <a
            href="#contact"
            className={`mt-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 sm:px-5 sm:py-3 text-sm font-bold text-text-primary shadow-[0_10px_24px_rgba(17,24,39,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-neon-blue/25 hover:text-neon-blue ${
              isEven ? '' : 'lg:flex-row-reverse'
            }`}
          >
            Discuss similar project
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <ProjectPreview project={project} />
      </div>

      {index < projects.length - 1 && <div className="hairline" />}
    </div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="section-y relative overflow-hidden bg-white">
      <div className="absolute inset-0 grid-bg opacity-55" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_42%_at_50%_0%,rgba(49,87,213,0.06),transparent_62%)]" />

      <div className="section-shell relative z-10">
        <SectionHeader
          label="Our Work"
          title="Projects That Speak"
          description="Every project is a story of transformation. Here's a glimpse into the digital experiences we've crafted."
        />

        <div>
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
