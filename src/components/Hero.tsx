import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import TextReveal from './ui/TextReveal';
import MagneticButton from './ui/MagneticButton';

function ParticleField({ count = 1600, radius = 6 }: { count?: number; radius?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = Math.random() * radius;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count, radius]);

  const colors = useMemo(() => {
    const cols = new Float32Array(count * 3);
    const palette = [
      [0.19, 0.34, 0.84],
      [0.44, 0.35, 0.85],
      [0.77, 0.35, 0.54],
      [0.77, 0.78, 0.86],
    ];
    for (let i = 0; i < count; i++) {
      const c = palette[Math.floor(Math.random() * palette.length)];
      cols[i * 3] = c[0];
      cols[i * 3 + 1] = c[1];
      cols[i * 3 + 2] = c[2];
    }
    return cols;
  }, [count]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.024;
    pointsRef.current.rotation.x = Math.sin(time * 0.018) * 0.08;
    pointsRef.current.position.x += (mouseRef.current.x * 0.2 - pointsRef.current.position.x) * 0.025;
    pointsRef.current.position.y += (mouseRef.current.y * 0.2 - pointsRef.current.position.y) * 0.025;
  });

  return (
    <Points ref={pointsRef} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.015}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.NormalBlending}
        opacity={0.38}
      />
    </Points>
  );
}

const proofItems = ['150+ projects', '1-3 week delivery', 'India-wide support'];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center bg-[linear-gradient(180deg,#fbfaf7_0%,#ffffff_52%,#f7f4ee_100%)] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-32 lg:pb-18"
    >
      <div className="absolute inset-0 z-0 opacity-80">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          dpr={[1, 1.5]}
          style={{ background: 'transparent' }}
          gl={{ alpha: true, antialias: false }}
        >
          <ambientLight intensity={0.5} />
          <ParticleField />
        </Canvas>
      </div>

      <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_18%,rgba(49,87,213,0.1),transparent_28rem),linear-gradient(180deg,rgba(251,250,247,0.2),#fbfaf7_88%)]" />
      <div className="absolute left-1/2 top-28 z-[1] h-[38rem] w-[min(88vw,72rem)] -translate-x-1/2 rounded-full border border-white/70 bg-white/30 blur-3xl" />

      <div className="section-shell relative z-10 grid items-center gap-10 py-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 lg:py-12">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs sm:text-sm font-semibold text-text-secondary shadow-[0_12px_28px_rgba(17,24,39,0.06)] backdrop-blur-md text-center max-w-[90vw]"
          >
            <Sparkles className="h-4 w-4 text-neon-blue" />
            Award-winning digital agency for ambitious Indian businesses
          </motion.div>

          <h1 className="mx-auto max-w-[15ch] font-heading text-4xl font-extrabold leading-[0.94] tracking-[-0.06em] text-text-primary text-balance sm:text-5xl md:text-6xl lg:mx-0 lg:max-w-[13ch] lg:text-[4.8rem] xl:text-[5.7rem]">
            <span className="block">
              <TextReveal as="span" mode="letter" delay={0.28}>
                We don't build
              </TextReveal>
            </span>
            <span className="block">
              <TextReveal as="span" mode="letter" delay={0.58}>
                websites. We build
              </TextReveal>
            </span>
            <span className="block gradient-text">
              <TextReveal as="span" mode="letter" delay={0.88}>
                digital experiences.
              </TextReveal>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="mx-auto mt-6 sm:mt-7 max-w-2xl text-sm sm:text-lg leading-relaxed sm:leading-8 text-text-secondary md:text-xl lg:mx-0"
          >
            Premium website design and development across India, crafted with sharp strategy,
            refined visuals, and pricing that makes sense.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.42, duration: 0.7 }}
            className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
          >
            <MagneticButton variant="primary" href="#contact" strength={0.18} className="w-full sm:w-auto text-center">
              Start Your Project
            </MagneticButton>
            <MagneticButton variant="outline" href="#portfolio" strength={0.18} className="w-full sm:w-auto text-center">
              View Our Work
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.65, duration: 0.65 }}
            className="mt-9 flex flex-wrap justify-center gap-2 sm:gap-3 lg:justify-start"
          >
            {proofItems.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-text-secondary shadow-[0_8px_20px_rgba(17,24,39,0.04)]"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_35%_20%,rgba(49,87,213,0.14),transparent_34%),radial-gradient(circle_at_80%_70%,rgba(196,90,138,0.12),transparent_34%)] blur-2xl" />
          <div className="premium-card relative overflow-hidden rounded-[2rem] p-3 sm:p-4 md:p-5">
            <div className="rounded-[1.4rem] border border-slate-200/80 bg-[#f8f6f1] p-4 shadow-inner">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff6b5e]" />
                <span className="h-3 w-3 rounded-full bg-[#f4bd4f]" />
                <span className="h-3 w-3 rounded-full bg-[#58c56d]" />
                <span className="ml-2 h-6 flex-1 rounded-full bg-white/80" />
              </div>

              <div className="grid gap-4">
                <div className="rounded-[1.2rem] bg-white p-5 shadow-[0_16px_38px_rgba(17,24,39,0.08)]">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <div className="h-3 w-24 rounded-full bg-slate-200" />
                      <div className="mt-3 h-7 w-48 rounded-full bg-text-primary" />
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neon-blue text-white">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    <div className="h-24 rounded-2xl bg-[linear-gradient(135deg,#eef3ff,#dfe7ff)]" />
                    <div className="h-24 rounded-2xl bg-[linear-gradient(135deg,#f5edf8,#eadff8)]" />
                    <div className="h-24 rounded-2xl bg-[linear-gradient(135deg,#fff5ed,#f9e7dc)]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-4">
                  <div className="rounded-[1.2rem] bg-white p-5 shadow-[0_14px_30px_rgba(17,24,39,0.06)]">
                    <div className="text-3xl font-extrabold tracking-[-0.05em] text-text-primary">98%</div>
                    <div className="mt-1 text-sm font-medium text-text-secondary">Client satisfaction</div>
                  </div>
                  <div className="rounded-[1.2rem] bg-text-primary p-5 text-white shadow-[0_18px_42px_rgba(17,24,39,0.18)]">
                    <div className="text-3xl font-extrabold tracking-[-0.05em]">5+</div>
                    <div className="mt-1 text-sm font-medium text-white/70">Years experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-secondary md:flex"
      >
        <span className="text-[0.68rem] font-bold uppercase tracking-[0.22em]">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5 text-neon-blue" />
        </motion.div>
      </motion.div>
    </section>
  );
}
