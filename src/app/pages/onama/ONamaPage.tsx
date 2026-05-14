import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useInView,
} from 'motion/react';
import {
  Atom,
  Camera,
  ChefHat,
  Droplets,
  Layers,
  Sparkles,
  Users,
  Wand2,
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import img1 from '@/imports/image-1.png';
import img2 from '@/imports/image-2.png';
import img3 from '@/imports/image-3.png';
import img4 from '@/imports/image-4.png';
import img5 from '@/imports/image-5.png';
import img6 from '@/imports/image-6.png';
import './onama-premium.css';

const galleryImages = [
  { src: img1, alt: 'Premium desert, detalj' },
  { src: img2, alt: 'Čokolada i tekstura' },
  { src: img3, alt: 'Gelato i krem' },
  { src: img4, alt: 'Palačinke i preliv' },
  { src: img5, alt: 'Slojeviti desert' },
  { src: img6, alt: 'Završni dodaci' },
];

const steps = [
  { n: 1, title: 'Izaberi bazu', desc: 'Waffle, palačinke, gelato ili druga osnova — tvoj početak formule.', icon: Layers },
  { n: 2, title: 'Dodaj krem i prelive', desc: 'Premium kremovi i prelivi u slojevima, po tvom ukusu.', icon: Droplets },
  { n: 3, title: 'Izaberi dodatke', desc: 'Posip, voće, čokolada, hrskavi elementi — potpuna kontrola.', icon: Sparkles },
  { n: 4, title: 'Kreiraj svoju formulu', desc: 'Sveže složeno, vizuelno dramatično, spremno za trenutak koji pamtiš.', icon: Wand2 },
];

const whyCards = [
  { title: 'Sveže pripremljeno', text: 'Svaka kombinacija nastaje u trenutku — ništa unapred „osušeno“.', icon: ChefHat },
  { title: 'Premium sastojci', text: 'Odabir koji osetiš u teksturi, mirisu i dubini ukusa.', icon: Atom },
  { title: 'Potpuno personalizovano', text: 'Ti si autor formule; mi smo laboratorija koja je oživljava.', icon: Wand2 },
  { title: 'Vizuelni doživljaj', text: 'Boje, slojevi, prelivi — desert koji poziva na fotografiju.', icon: Camera },
  { title: 'Stvoreno za deljenje trenutaka', text: 'Za dvoje, ekipu ili poseban datum — iskustvo koje se deli.', icon: Users },
];

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const fn = () => setReduced(mq.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);
  return reduced;
}

function MouseGlow({ reduced }: { reduced: boolean }) {
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const smoothX = useSpring(mx, { stiffness: 120, damping: 28, mass: 0.4 });
  const smoothY = useSpring(my, { stiffness: 120, damping: 28, mass: 0.4 });
  const spotlight = useMotionTemplate`radial-gradient(55vw circle at ${smoothX}px ${smoothY}px, rgba(232,93,117,0.12), transparent 52%)`;

  const move = useCallback(
    (e: React.PointerEvent) => {
      if (reduced) return;
      mx.set(e.clientX);
      my.set(e.clientY);
    },
    [mx, my, reduced],
  );

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] mix-blend-normal"
      style={{ background: spotlight }}
      onPointerMove={move}
    />
  );
}

function FloatingMolecules({ reduced }: { reduced: boolean }) {
  const nodes = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${(i * 7.3) % 100}%`,
        top: `${(i * 11) % 100}%`,
        size: 28 + (i % 5) * 16,
        delay: i * 0.35,
        duration: 8 + (i % 4) * 2,
      })),
    [],
  );

  if (reduced) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      {nodes.map((m) => (
        <motion.div
          key={m.id}
          className="onama-molecule-float absolute rounded-full border border-[#E85D75]/20 bg-gradient-to-br from-white/80 to-[#FFE8ED]/50 shadow-[0_0_36px_rgba(232,93,117,0.12)] backdrop-blur-[2px]"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: [0.15, 0.45, 0.2],
            scale: [1, 1.08, 1],
            y: [0, -24, 0],
          }}
          transition={{
            duration: m.duration,
            repeat: Infinity,
            delay: m.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function BrandAtmosphereBg() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#FFF5F7] via-[#FFF0F3] to-[#FFE8ED]"
    >
      <div className="onama-liquid-glow absolute -left-1/4 top-0 h-[85vh] w-[150%] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(255,196,212,0.55)_0%,transparent_68%)]" />
      <div className="onama-liquid-layer absolute inset-0 bg-[radial-gradient(ellipse_120%_85%_at_50%_115%,rgba(255,212,204,0.65)_0%,transparent_52%)]" />
      <div className="onama-liquid-layer-2 absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_18%_28%,rgba(232,93,117,0.09)_0%,transparent_52%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,251,252,0.65)_0%,rgba(255,232,237,0.45)_100%)]" />
      <div className="onama-shimmer-line absolute bottom-0 left-0 right-0 h-px opacity-90" />
    </div>
  );
}

function OptionalHeroVideo({ reduced }: { reduced: boolean }) {
  const [hide, setHide] = useState(false);
  if (reduced || hide) return null;
  return (
    <video
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover opacity-[0.1] mix-blend-multiply"
      autoPlay
      muted
      loop
      playsInline
      poster={img2}
      onError={() => setHide(true)}
    >
      <source src="/molekul-chocolate-hero.mp4" type="video/mp4" />
    </video>
  );
}

function LightParticles({ reduced }: { reduced: boolean }) {
  const items = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 13.7) % 100}%`,
        size: 2 + (i % 3),
        duration: 14 + (i % 8) * 2,
        delay: i * 0.4,
      })),
    [],
  );

  if (reduced) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      {items.map((p) => (
        <span
          key={p.id}
          className="onama-particle absolute rounded-full bg-[#E85D75]/30 shadow-[0_0_12px_rgba(232,93,117,0.28)]"
          style={{
            left: p.left,
            bottom: '-4%',
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function Reveal({
  children,
  className,
  reduced,
}: {
  children: React.ReactNode;
  className?: string;
  reduced: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-12% 0px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? false : { opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : reduced ? {} : { opacity: 0, y: 36 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function TiltWhyCard({
  item,
  index,
  reduced,
}: {
  item: (typeof whyCards)[0];
  index: number;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-0.5, 0.5], reduced ? [0, 0] : [9, -9]);
  const rotateY = useTransform(mx, [-0.5, 0.5], reduced ? [0, 0] : [-10, 10]);

  const move = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="group relative"
      onMouseMove={move}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-full rounded-2xl border border-[#FFD4CC]/80 bg-white/85 p-6 shadow-[0_0_0_1px_rgba(232,93,117,0.06),0_20px_50px_rgba(232,93,117,0.08)] backdrop-blur-xl transition-shadow duration-500 group-hover:border-[#E85D75]/35 group-hover:shadow-[0_0_36px_rgba(232,93,117,0.12),0_24px_56px_rgba(45,27,30,0.08)]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(120% 80% at 50% 0%, rgba(232,93,117,0.08) 0%, transparent 55%)',
          }}
        />
        <div className="mb-4 inline-flex rounded-xl border border-[#E85D75]/20 bg-[#FFF0F3] p-3 text-[#E85D75]">
          <Icon className="h-6 w-6" strokeWidth={1.25} />
        </div>
        <h3 className="onama-display text-xl font-semibold tracking-tight text-[#2D1B1E] md:text-2xl">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#8B6B6F] md:text-[15px]">{item.text}</p>
      </motion.div>
    </motion.div>
  );
}

function MagneticButton({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  const handle = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * 0.22);
    y.set(dy * 0.22);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      className="inline-block"
      onMouseMove={handle}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <Link
        to="/"
        className="relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#E85D75]/30 bg-gradient-to-b from-[#E85D75] to-[#D54D65] px-12 py-4 text-base font-semibold tracking-wide text-white shadow-[0_12px_40px_rgba(232,93,117,0.35)] transition-[box-shadow,transform] duration-300 hover:border-[#E85D75]/50 hover:shadow-[0_16px_48px_rgba(232,93,117,0.45)]"
      >
        <span className="absolute inset-0 bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,0.15)_50%,transparent_60%)] opacity-0 transition-opacity duration-500 hover:opacity-100" />
        Poseti Molekul
      </Link>
    </motion.div>
  );
}

function HorizontalGallery({ reduced }: { reduced: boolean }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    if (!el || reduced || paused) return;
    let raf = 0;
    const speed = 0.35;
    const tick = () => {
      if (!el) return;
      el.scrollLeft += speed;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      if (el.scrollLeft >= max - 1) el.scrollLeft = 0;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, paused]);

  const strip = [...galleryImages, ...galleryImages];

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-[#FFF5F7]/95 to-transparent md:w-32"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-[#FFF5F7]/95 to-transparent md:w-32"
      />
      <div
        ref={scroller}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="flex gap-5 overflow-x-auto pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollBehavior: 'auto' }}
      >
        {strip.map((img, i) => (
          <motion.figure
            key={`${img.alt}-${i}`}
            initial={reduced ? false : { opacity: 0, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.6, delay: (i % 6) * 0.05 }}
            whileHover={reduced ? {} : { scale: 1.04 }}
            className="relative w-[72vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-[#FFD4CC]/90 bg-white/80 shadow-sm sm:w-[48vw] md:w-[36vw] lg:w-[28vw]"
          >
            <img src={img.src} alt={img.alt} className="aspect-[4/5] h-full w-full object-cover" loading="lazy" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D1B1E]/35 via-transparent to-transparent opacity-80" />
          </motion.figure>
        ))}
      </div>
    </div>
  );
}

export function ONamaPage() {
  const reduced = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 180]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    document.documentElement.classList.add('onama-page-active');
    return () => document.documentElement.classList.remove('onama-page-active');
  }, []);

  const titleWords = ['Više', 'od', 'deserta.'];

  return (
    <div className="onama-root relative min-h-screen bg-gradient-to-br from-[#FFF5F7] via-[#FFF0F3] to-[#FFE8ED] text-[#2D1B1E] antialiased">
      <style>{`
        html.onama-page-active { scroll-behavior: smooth; }
      `}</style>

      <MouseGlow reduced={reduced} />

      {/* ——— HERO ——— */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-28 text-center sm:px-8"
      >
        <BrandAtmosphereBg />
        <OptionalHeroVideo reduced={reduced} />
        <LightParticles reduced={reduced} />
        <FloatingMolecules reduced={reduced} />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-20 max-w-4xl">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E85D75] sm:text-xs">
            Molekul Food &amp; Soul Lab
          </p>
          <h1 className="onama-display text-[clamp(2.75rem,9vw,5.5rem)] font-semibold leading-[0.95] text-[#2D1B1E]">
            {titleWords.map((w, i) => (
              <motion.span
                key={w}
                className="inline-block pr-[0.2em] last:pr-0"
                initial={reduced ? false : { opacity: 0, y: 48, rotateX: -25 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  delay: reduced ? 0 : 0.12 + i * 0.12,
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="mx-auto mt-8 max-w-2xl text-base font-light leading-relaxed text-[#8B6B6F] sm:text-lg md:text-xl"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Molekul je mesto gde se ukusi, teksture i emocije spajaju u jedinstveno iskustvo. Svaka kombinacija se
            priprema sveže, slojevito i pažljivo — kako bi svaki zalogaj ostao u sećanju.
          </motion.p>
        </motion.div>

        <motion.div
          aria-hidden
          className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
          animate={reduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="h-12 w-[1px] bg-gradient-to-b from-[#E85D75]/50 to-transparent" />
        </motion.div>
      </section>

      {/* ——— NAŠA PRIČA ——— */}
      <section className="relative z-10 border-t border-[#FFD4CC]/60 bg-white/45 px-5 py-24 backdrop-blur-sm sm:px-8 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:items-center md:gap-20">
          <Reveal reduced={reduced} className="order-2 md:order-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E85D75]">Naša priča</p>
            <h2 className="onama-display mt-4 text-4xl font-semibold text-[#2D1B1E] md:text-5xl">Laboratorija slatkih ukusa</h2>
            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-[#8B6B6F] sm:text-base">
              <p>
                Molekul je nastao iz želje da desert bude više od porudžbine — da postane lična formula, slojevita
                priča i vizuelni ritual. Kombinujemo waffle, palačinke, gelato, kremove, prelive i dodatke u jednom
                fluidnom iskustvu.
              </p>
              <p>
                Koristimo premium sastojke i svežu pripremu: gost bira, mi gradimo. Ti postaješ kreator svoje formule;
                naš prostor je moderna laboratorija ukusa — daleko od klasične poslastičarnice.
              </p>
            </div>
          </Reveal>
          <Reveal reduced={reduced} className="order-1 md:order-2">
            <motion.div
              whileHover={reduced ? {} : { scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative overflow-hidden rounded-3xl border border-[#FFD4CC]/90 bg-white/70 shadow-[0_24px_60px_rgba(232,93,117,0.12)]"
            >
              <img src={img3} alt="Molekul desert, slojevita tekstura" className="aspect-[4/5] w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#FFF5F7]/60 via-transparent to-[#E85D75]/10" />
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* ——— KAKO FUNKCIONIŠE ——— */}
      <section className="relative z-10 border-t border-[#FFD4CC]/60 bg-[#FFFBFC]/70 px-5 py-24 backdrop-blur-sm sm:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal reduced={reduced} className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E85D75]">Proces</p>
            <h2 className="onama-display mt-4 text-4xl font-semibold text-[#2D1B1E] md:text-5xl">Kako funkcioniše</h2>
            <p className="mt-4 text-[#8B6B6F]">Četiri koraka do tvoje jedinstvene formule — jasno, premium, bez žurbe.</p>
          </Reveal>

          <div className="relative mt-16 md:mt-20">
            <div
              aria-hidden
              className="absolute left-[10%] right-[10%] top-8 hidden h-[2px] overflow-hidden rounded-full bg-[#FFD4CC]/80 md:block"
            >
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-[#FFD4CC] via-[#E85D75] to-[#FFD4CC]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="grid gap-6 md:grid-cols-4 md:gap-4">
              {steps.map((s, i) => {
                const Icon = s.icon;
                const active = activeStep === i;
                return (
                  <motion.button
                    key={s.n}
                    type="button"
                    onMouseEnter={() => setActiveStep(i)}
                    onFocus={() => setActiveStep(i)}
                    initial={reduced ? false : { opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.55 }}
                    whileHover={reduced ? {} : { y: -6 }}
                    className={`relative rounded-2xl border p-6 text-left transition-colors duration-300 ${
                      active
                        ? 'border-[#E85D75]/45 bg-white/95 shadow-[0_12px_40px_rgba(232,93,117,0.15)]'
                        : 'border-[#FFD4CC]/70 bg-white/75 hover:border-[#E85D75]/30'
                    } backdrop-blur-md`}
                  >
                    <motion.span
                      className="absolute -top-3 left-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E85D75]/25 bg-white text-sm font-bold text-[#E85D75] shadow-md"
                      animate={reduced ? {} : active ? { y: [0, -4, 0] } : {}}
                      transition={{ duration: 2, repeat: active && !reduced ? Infinity : 0, ease: 'easeInOut' }}
                    >
                      {s.n}
                    </motion.span>
                    <span className="mt-6 mb-3 inline-flex text-[#E85D75]">
                      <Icon className="h-6 w-6" strokeWidth={1.25} />
                    </span>
                    <h3 className="onama-display text-xl font-semibold text-[#2D1B1E]">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#8B6B6F]">{s.desc}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ——— ZAŠTO MOLEKUL ——— */}
      <section className="relative z-10 border-t border-[#FFD4CC]/60 bg-white/40 px-5 py-24 backdrop-blur-sm sm:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal reduced={reduced} className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E85D75]">Razlog</p>
            <h2 className="onama-display mt-4 text-4xl font-semibold text-[#2D1B1E] md:text-5xl">Zašto Molekul</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyCards.map((c, i) => (
              <TiltWhyCard key={c.title} item={c} index={i} reduced={reduced} />
            ))}
          </div>
        </div>
      </section>

      {/* ——— ISKUSTVO ——— */}
      <section className="relative z-10 border-t border-[#FFD4CC]/60 bg-[#FFF5F7]/80 px-0 py-24 backdrop-blur-sm md:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal reduced={reduced} className="mb-4 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E85D75]">Galerija</p>
            <h2 className="onama-display mt-4 text-4xl font-semibold text-[#2D1B1E] md:text-5xl">Iskustvo Molekula</h2>
            <p className="mt-4 text-[#8B6B6F]">
              Trenuci, teksture i emocije — od parova i društava do detalja čokolade, palačinki i gelata.
            </p>
          </Reveal>
        </div>
        <div className="mt-12 pl-5 sm:pl-8">
          <HorizontalGallery reduced={reduced} />
        </div>
      </section>

      {/* ——— CTA ——— */}
      <section className="relative z-10 overflow-hidden border-t border-[#FFD4CC]/60 bg-gradient-to-b from-[#FFF0F3] to-[#FFE8ED] px-5 py-28 sm:px-8 md:py-36">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_100%,rgba(232,93,117,0.12)_0%,transparent_58%)]" />
        <LightParticles reduced={reduced} />
        <div
          aria-hidden
          className="onama-liquid-layer pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_75%_at_50%_100%,rgba(255,196,212,0.45)_0%,transparent_52%)] opacity-70 mix-blend-multiply"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <motion.h2
            className="onama-display text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-tight text-[#2D1B1E]"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Kreiraj svoju formulu.
          </motion.h2>
          <p className="mx-auto mt-6 max-w-xl text-[#8B6B6F]">
            Uđi u lab, složi slojeve, podeli trenutak. Molekul čeka tvoju kombinaciju.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <MagneticButton reduced={reduced} />
            <Button
              asChild
              variant="ghost"
              className="rounded-full border border-[#E85D75]/35 bg-white/80 px-8 font-semibold text-[#2D1B1E] shadow-sm hover:bg-[#FFE8ED]"
            >
              <Link to="/korak1">Započni kreiranje</Link>
            </Button>
          </div>
          <p className="mt-10">
            <Link to="/kontakt" className="text-sm text-[#8B6B6F] underline-offset-4 transition-colors hover:text-[#E85D75] hover:underline">
              Kontakt za posebne događaje
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
