import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import {
  menuFolderGalleries,
  menuImageDisplayName,
  MENU_GALLERY_DEFAULT_PRICE_RSD,
} from '../data/menuImageAssets';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  ArrowRight,
  Award,
  Camera,
  ChefHat,
  ChevronRight,
  Flame,
  Grid3X3,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { cn } from '../components/ui/utils';

const folderSlug = (title: string) =>
  `meni-${title
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\s+/g, '-')
    .toLowerCase()
    .replace(/[^a-z0-9-]/gi, '')}`;

const folderIntro: Record<string, string> = {
  'Američke palacinke': 'Hrskava tekstura, bogati fil i neograničene kombinacije — klasična osnova za moderne deserte.',
  Belgijski: 'Veliki waffle formati, idealni za slojevite kreme i prelive.',
  'Mini palacinke': 'Mali zalogaji, veliki ukus — savršeni za deleće porcije i degustacije.',
  'Vafl na štapiću': 'Zlatni vafl na štapiću — praktično, fotogenično i uvek sveže.',
};

function formatPrice(n: number) {
  return new Intl.NumberFormat('sr-Latn-RS', { maximumFractionDigits: 0 }).format(n);
}

type SpotlightKind = 'chef' | 'popular' | 'photo';

function spotlightForIndex(i: number): { kind: SpotlightKind; label: string } | null {
  const r = i % 6;
  if (r === 0) return { kind: 'chef', label: 'Chef preporuka' };
  if (r === 2) return { kind: 'popular', label: 'Popularno' };
  if (r === 4) return { kind: 'photo', label: 'Najviše fotografisano' };
  return null;
}

function SectionParticles() {
  const nodes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        x: `${(i * 17 + 7) % 100}%`,
        y: `${(i * 23) % 100}%`,
        s: 3 + (i % 4),
        d: 5 + (i % 5) * 1.2,
      })),
    [],
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {nodes.map((n) => (
        <motion.span
          key={n.id}
          className="absolute rounded-full bg-[#E85D75]/20 shadow-[0_0_14px_rgba(232,93,117,0.35)]"
          style={{ left: n.x, top: n.y, width: n.s, height: n.s }}
          animate={{ y: [0, -10, 0], opacity: [0.2, 0.55, 0.2], scale: [1, 1.2, 1] }}
          transition={{ duration: n.d, repeat: Infinity, ease: 'easeInOut', delay: n.id * 0.12 }}
        />
      ))}
    </div>
  );
}

function MagneticAddButton({
  children,
  onClick,
  disabled,
  className,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 22 });
  const sy = useSpring(y, { stiffness: 280, damping: 22 });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current || disabled) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * 0.12);
    y.set(dy * 0.12);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </motion.button>
  );
}

function ProductCardCinematic({
  src,
  fileName,
  folderTitle,
  index,
  justAdded,
  onAdd,
}: {
  src: string;
  fileName: string;
  folderTitle: string;
  index: number;
  justAdded: boolean;
  onAdd: () => void;
}) {
  const title = menuImageDisplayName(fileName);
  const wrapRef = useRef<HTMLDivElement>(null);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const imgTx = useSpring(0, { stiffness: 280, damping: 32 });
  const imgTy = useSpring(0, { stiffness: 280, damping: 32 });
  const glow = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, rgba(255,255,255,0.55), rgba(232,93,117,0.08) 45%, transparent 62%)`;

  const move = (e: React.MouseEvent) => {
    if (!wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    spotX.set(px * 100);
    spotY.set(py * 100);
    imgTx.set(-(px - 0.5) * 18);
    imgTy.set(-(py - 0.5) * 14);
  };
  const leave = () => {
    spotX.set(50);
    spotY.set(50);
    imgTx.set(0);
    imgTy.set(0);
  };

  const spot = spotlightForIndex(index);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.35), ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group/card relative flex h-full flex-col overflow-hidden rounded-2xl',
        'border border-[#FFD4CC]/90 bg-white/95 shadow-[0_6px_28px_-8px_rgba(232,93,117,0.12),0_0_0_1px_rgba(255,255,255,0.8)]',
        'backdrop-blur-md transition-[box-shadow,transform] duration-500 ease-out',
        'hover:-translate-y-1 hover:border-[#E85D75]/35 hover:shadow-[0_16px_48px_-12px_rgba(232,93,117,0.2),0_0_0_1px_rgba(232,93,117,0.12)]',
      )}
    >
      {spot && (
        <div
          className={cn(
            'absolute left-2 top-2 z-30 inline-flex max-w-[calc(100%-1rem)] items-center gap-1 rounded-full px-2 py-0.5 text-[8px] font-bold uppercase leading-tight tracking-wide text-white shadow-md backdrop-blur-md sm:left-2.5 sm:top-2.5 sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[9px]',
            spot.kind === 'chef' && 'bg-gradient-to-r from-[#5c3d32] to-[#8B5E4D] ring-1 ring-white/30',
            spot.kind === 'popular' && 'bg-gradient-to-r from-[#E85D75] to-[#D54D65] ring-1 ring-white/40',
            spot.kind === 'photo' && 'bg-gradient-to-r from-[#2D1B1E] to-[#4a2f35] ring-1 ring-white/25',
          )}
        >
          {spot.kind === 'chef' && <ChefHat className="h-3 w-3 shrink-0 opacity-90 sm:h-3.5 sm:w-3.5" aria-hidden />}
          {spot.kind === 'popular' && <Flame className="h-3 w-3 shrink-0 opacity-90 sm:h-3.5 sm:w-3.5" aria-hidden />}
          {spot.kind === 'photo' && <Camera className="h-3 w-3 shrink-0 opacity-90 sm:h-3.5 sm:w-3.5" aria-hidden />}
          {spot.label}
        </div>
      )}

      <div
        ref={wrapRef}
        onMouseMove={move}
        onMouseLeave={leave}
        className="relative aspect-[4/5] min-h-[100px] w-full overflow-hidden sm:min-h-[110px] md:min-h-[108px] lg:min-h-[100px] xl:aspect-[3/4] xl:min-h-[112px]"
      >
        <motion.div className="relative h-full w-full overflow-hidden" style={{ x: imgTx, y: imgTy, scale: 1.04 }}>
          <ImageWithFallback
            src={src}
            alt={title}
            className="h-full w-full object-cover object-center transition-[filter,transform] duration-700 ease-out group-hover/card:scale-[1.06] group-hover/card:brightness-[1.04] group-hover/card:contrast-[1.02]"
            loading="lazy"
            decoding="async"
          />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#FFF5F7]/50 via-transparent to-[#E85D75]/10" />
        <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_95%_60%_at_50%_100%,rgba(232,93,117,0.18)_0%,transparent_65%)]" />
        <motion.div
          className="pointer-events-none absolute inset-0 z-[3] mix-blend-soft-light opacity-80"
          style={{ background: glow }}
        />
        <div className="pointer-events-none absolute inset-0 z-[4] translate-x-[-120%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition duration-700 ease-out group-hover/card:translate-x-[120%] group-hover/card:opacity-100" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-px bg-gradient-to-r from-transparent via-[#E85D75]/25 to-transparent opacity-90" />
      </div>

      <figcaption className="relative z-10 flex flex-1 flex-col gap-0 border-t border-[#FFE8ED] bg-gradient-to-b from-white to-[#FFFBFC] px-2.5 py-3 backdrop-blur-sm sm:px-3 sm:py-3.5 lg:px-2.5 lg:py-3">
        <p className="line-clamp-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#E85D75] sm:text-[10px]">
          {folderTitle}
        </p>
        <h3 className="mt-1 line-clamp-2 text-left text-xs font-semibold leading-snug tracking-tight text-[#2D1B1E] sm:text-sm lg:text-[13px]">
          {title}
        </h3>
        <div className="mt-2.5 flex items-end justify-between gap-2 border-t border-dashed border-[#E85D75]/20 pt-2.5">
          <span className="text-[9px] font-semibold uppercase tracking-wider text-[#8B6B6F]">od</span>
          <div className="text-right">
            <span className="block text-base font-bold tabular-nums leading-none tracking-tight text-[#2D1B1E] sm:text-lg lg:text-base">
              {formatPrice(MENU_GALLERY_DEFAULT_PRICE_RSD)}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B6B6F]">RSD</span>
          </div>
        </div>

        <MagneticAddButton
          onClick={onAdd}
          disabled={justAdded}
          className={cn(
            'relative mt-3 w-full overflow-hidden rounded-lg py-4 text-[11px] font-semibold tracking-wide text-white transition-shadow disabled:opacity-95 sm:text-xs',
            'shadow-[0_6px_28px_rgba(232,93,117,0.4)]',
            justAdded
              ? 'bg-[#2D1B1E] shadow-inner'
              : 'bg-gradient-to-b from-[#F2788E] via-[#E85D75] to-[#D94F68] hover:shadow-[0_10px_40px_rgba(232,93,117,0.55)]',
          )}
        >
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#D54D65]/20 to-transparent" />
          <span className="relative inline-flex w-full items-center justify-center gap-2.5">
            <motion.span animate={justAdded ? { scale: [1, 1.25, 1] } : {}} transition={{ duration: 0.45 }}>
              <ShoppingCart className="h-4 w-4 shrink-0 sm:h-4 sm:w-4" aria-hidden />
            </motion.span>
            {justAdded ? 'Dodato u korpu' : 'Dodaj u korpu'}
          </span>
        </MagneticAddButton>
      </figcaption>
    </motion.figure>
  );
}

function SectionLuxuryHeader({
  folderTitle,
  folderIndex,
  intro,
  count,
  slug,
}: {
  folderTitle: string;
  folderIndex: number;
  intro: string;
  count: number;
  slug: string;
}) {
  return (
    <motion.div
      className="relative mb-10 overflow-hidden rounded-3xl border border-[#FFD4CC]/90 bg-gradient-to-br from-white via-[#FFFBFC] to-[#FFF0F3] shadow-[0_16px_48px_-16px_rgba(232,93,117,0.12)] ring-1 ring-white/80 sm:mb-12"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_15%_0%,rgba(255,196,212,0.35)_0%,transparent_52%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_100%_100%,rgba(232,93,117,0.08)_0%,transparent_48%)]" />
      <SectionParticles />

      <div className="pointer-events-none absolute -left-16 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-[#E85D75]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 bottom-0 h-40 w-40 rounded-full bg-[#FFB8CE]/30 blur-3xl" />

      <div className="relative px-6 py-9 sm:px-10 sm:py-11 md:px-12 md:py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08, duration: 0.45 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E85D75]/20 bg-[#FFF0F3]/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E85D75] shadow-sm backdrop-blur-sm sm:text-xs"
        >
          <Award className="h-4 w-4 text-[#E85D75]" aria-hidden />
          Chef Selection
        </motion.div>

        <h2
          id={`${slug}-heading`}
          className="max-w-4xl text-3xl font-bold leading-[1.12] tracking-tight text-[#2D1B1E] sm:text-4xl md:text-5xl"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          {folderTitle}
        </h2>
        {intro ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8B6B6F] sm:text-lg">{intro}</p>
        ) : null}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-[#FFD4CC]/80 bg-white/85 px-4 py-2.5 text-sm text-[#8B6B6F] shadow-sm backdrop-blur-sm">
            <Grid3X3 className="h-4 w-4 text-[#E85D75]" aria-hidden />
            <span className="font-semibold text-[#2D1B1E]">{count}</span>
            <span>delikatesa u ovoj kolekciji</span>
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B6B6F]">
            Kolekcija {String(folderIndex + 1).padStart(2, '0')}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export const Meni: React.FC = () => {
  const { addToCart } = useOrder();
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const galleryItemKey = (folderTitle: string, fileName: string) => `${folderTitle}|${fileName}`;

  const navItems = useMemo(
    () =>
      menuFolderGalleries.map((f) => ({
        title: f.folderTitle,
        slug: folderSlug(f.folderTitle),
        count: f.images.length,
      })),
    [],
  );

  const handleAddToCart = (folderTitle: string, fileName: string) => {
    const display = menuImageDisplayName(fileName);
    const name = `${folderTitle} — ${display}`;
    const key = galleryItemKey(folderTitle, fileName);
    addToCart({
      id: `menu-galerija-${folderTitle}-${fileName}`.replace(/\s+/g, '-'),
      name,
      price: MENU_GALLERY_DEFAULT_PRICE_RSD,
      type: 'premade',
    });
    setAddedKey(key);
    window.setTimeout(() => setAddedKey(null), 2000);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-[#FFF5F7] via-[#FFF0F3] to-[#FFE8ED] pb-28 pt-6 sm:pt-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[min(65vh,560px)] bg-[radial-gradient(ellipse_90%_65%_at_50%_-15%,rgba(255,196,212,0.55)_0%,transparent_58%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_85%_25%,rgba(232,93,117,0.06)_0%,transparent_50%)]"
      />

      <div className="relative container mx-auto max-w-7xl px-4 sm:px-6">
        <motion.header
          className="mx-auto mb-14 max-w-3xl text-center sm:mb-20"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E85D75]/15 bg-white/80 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E85D75] shadow-sm backdrop-blur-sm sm:text-xs">
            <Sparkles className="h-4 w-4 text-[#E85D75]" aria-hidden />
            Molekul Food &amp; Soul Lab
          </div>
          <h1 className="bg-gradient-to-br from-[#2D1B1E] via-[#4a2f35] to-[#2D1B1E] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl">
            Meni
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#8B6B6F] sm:text-lg">
            Galerija ukusa po kategorijama — svaki proizvod je deo naše laboratorije slatkiša. Dodaj u korpu ili složi
            sopstvenu kombinaciju u kreatoru narudžbine.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              className="h-12 rounded-full bg-gradient-to-b from-[#F2788E] to-[#E85D75] px-10 text-base font-semibold text-white shadow-[0_8px_32px_rgba(232,93,117,0.35)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Link to="/korak1" className="inline-flex items-center gap-2">
                Započni narudžbinu
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-[#E85D75]/30 bg-white/85 px-10 text-base font-semibold text-[#2D1B1E] shadow-sm backdrop-blur-sm hover:bg-[#FFF0F3]"
            >
              <Link to="/korpa" className="inline-flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#E85D75]" aria-hidden />
                Korpa
              </Link>
            </Button>
          </div>
        </motion.header>

        <nav
          aria-label="Kategorije menija"
          className="sticky top-14 z-40 -mx-2 mb-12 border-y border-[#FFD4CC]/60 bg-[#FFF5F7]/90 py-3.5 backdrop-blur-xl sm:top-16 sm:-mx-4 sm:mb-14"
        >
          <div className="scrollbar-hide flex snap-x snap-mandatory items-center justify-start gap-2.5 overflow-x-auto px-2 sm:justify-center">
            {navItems.map((item) => (
              <a
                key={item.slug}
                href={`#${item.slug}`}
                className="snap-center shrink-0 rounded-full border border-[#FFD4CC]/90 bg-white/90 px-5 py-2.5 text-sm font-semibold text-[#2D1B1E] shadow-sm transition-all hover:border-[#E85D75]/35 hover:bg-[#FFF0F3] hover:shadow-md"
              >
                <span className="hidden sm:inline">{item.title}</span>
                <span className="sm:hidden">{item.title.split(' ')[0]}</span>
                <span className="ml-2 tabular-nums text-xs font-medium text-[#8B6B6F]">({item.count})</span>
              </a>
            ))}
          </div>
        </nav>

        <div className="space-y-24 sm:space-y-28">
          {menuFolderGalleries.map((folder, folderIndex) => {
            const slug = folderSlug(folder.folderTitle);
            const intro = folderIntro[folder.folderTitle] ?? '';

            return (
              <section key={folder.folderTitle} id={slug} aria-labelledby={`${slug}-heading`} className="scroll-mt-32">
                <SectionLuxuryHeader
                  folderTitle={folder.folderTitle}
                  folderIndex={folderIndex}
                  intro={intro}
                  count={folder.images.length}
                  slug={slug}
                />

                <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 md:gap-3 lg:grid-cols-5 lg:gap-3 xl:gap-3.5">
                  {folder.images.map(({ src, fileName }, i) => {
                    const key = galleryItemKey(folder.folderTitle, fileName);
                    const justAdded = addedKey === key;
                    return (
                      <li key={`${folder.folderTitle}-${fileName}`} className="list-none">
                        <ProductCardCinematic
                          src={src}
                          fileName={fileName}
                          folderTitle={folder.folderTitle}
                          index={i}
                          justAdded={justAdded}
                          onAdd={() => handleAddToCart(folder.folderTitle, fileName)}
                        />
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        <motion.div
          className="relative mx-auto mt-24 max-w-3xl overflow-hidden rounded-3xl border border-[#E85D75]/15 bg-gradient-to-br from-[#E85D75]/[0.08] via-white to-[#FFF0F3] p-10 text-center shadow-[0_16px_48px_-16px_rgba(232,93,117,0.18)] sm:mt-28 sm:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.7)_0%,transparent_50%)]" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-[#2D1B1E] sm:text-3xl">Spreman za sledeću formulu?</h2>
            <p className="mx-auto mt-3 max-w-md text-[#8B6B6F]">
              Kreator narudžbine vodi te kroz bazu, kreme, posip i dodatke — korak po korak.
            </p>
            <Button
              asChild
              className="mt-8 h-12 rounded-full bg-gradient-to-b from-[#F2788E] to-[#E85D75] px-10 font-semibold text-white shadow-lg hover:opacity-95"
            >
              <Link to="/korak1" className="inline-flex items-center gap-2">
                Pokreni kreator
                <ChevronRight className="h-5 w-5" aria-hidden />
              </Link>
            </Button>
          </div>
        </motion.div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-[#E85D75]/25 bg-white/90 px-8 font-semibold text-[#2D1B1E] shadow-sm backdrop-blur-sm hover:bg-[#FFF0F3]"
          >
            <Link to="/">Početna</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-[#E85D75]/25 bg-white/90 px-8 font-semibold text-[#2D1B1E] shadow-sm backdrop-blur-sm hover:bg-[#FFF0F3]"
          >
            <Link to="/kontakt">Kontakt</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
