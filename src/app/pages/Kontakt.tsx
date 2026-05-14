import React, { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import {
  Clock,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';

const ADDRESS_LINE = 'Aleksandra Benjaka 24, Novi Sad';
const ADDRESS_QUERY = encodeURIComponent(`${ADDRESS_LINE}, Serbia`);
const MAPS_EMBED = `https://maps.google.com/maps?q=${ADDRESS_QUERY}&z=16&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${ADDRESS_QUERY}`;

const PHONE_DISPLAY = '+381 62 555 0123';
const PHONE_HREF = '+381625550123';

const EMAIL = 'hello@molekul.rs';

const HOURS_LINES = ['Ponedeljak–nedelja: 10:00–22:00', 'Praznici: po najavi na društvenim mrežama'];

const INSTAGRAM_URL = 'https://www.instagram.com/molekul.rs/';
const TIKTOK_URL = 'https://www.tiktok.com/@molekul';

function TikTokGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
    </svg>
  );
}

function SocialPreviewCard({
  href,
  label,
  handle,
  accent,
  children,
}: {
  href: string;
  label: string;
  handle: string;
  accent: 'instagram' | 'tiktok';
  children: React.ReactNode;
}) {
  const ring =
    accent === 'instagram'
      ? 'from-[#f09433] via-[#dc2743] to-[#bc1888]'
      : 'from-[#00f2ea] via-[#ff0050] to-[#00f2ea]';
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#FFD4CC]/90 bg-white/90 p-1 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div
        className={`relative aspect-[4/5] max-h-[220px] overflow-hidden rounded-xl bg-gradient-to-br ${ring} p-[2px]`}
      >
        <div className="flex h-full w-full flex-col overflow-hidden rounded-[10px] bg-[#FFFBFC]">{children}</div>
      </div>
      <div className="flex items-center justify-between px-3 py-2.5">
        <span className="text-xs font-semibold text-[#2D1B1E]">{label}</span>
        <span className="text-xs text-[#8B6B6F] group-hover:text-[#E85D75]">{handle}</span>
      </div>
    </a>
  );
}

export const Kontakt: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      toast.error('Unesi poruku pre slanja.');
      return;
    }
    toast.success('Poruka je poslata. Javićemo ti se uskoro!');
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF5F7] via-[#FFF0F3] to-[#FFE8ED] pb-24 pt-8 sm:pt-12">
      <div className="container mx-auto max-w-6xl px-4">
        {/* 1. Naslov */}
        <motion.header
          className="mx-auto mb-12 max-w-2xl text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-3xl font-bold tracking-tight text-[#2D1B1E] sm:text-4xl md:text-5xl">Poseti Molekul</h1>
          <p className="mt-4 text-base leading-relaxed text-[#8B6B6F] sm:text-lg">
            Rezervacije, pitanja ili samo želja za dobrim desertom — tu smo.
          </p>
        </motion.header>

        {/* 2. Kontakt info + mapa */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
          >
            <div className="rounded-2xl border border-[#FFD4CC]/90 bg-white/90 p-5 shadow-sm sm:p-6">
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFE8ED] text-[#E85D75]">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h2 className="font-semibold text-[#2D1B1E]">Adresa</h2>
                  <p className="mt-1 text-[#8B6B6F]">{ADDRESS_LINE}</p>
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E85D75] underline-offset-2 hover:underline"
                  >
                    <Navigation className="h-4 w-4" aria-hidden />
                    Navigacija do lokala
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={`tel:${PHONE_HREF}`}
                className="flex gap-3 rounded-2xl border border-[#FFD4CC]/90 bg-white/90 p-4 shadow-sm transition-colors hover:border-[#E85D75]/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFE8ED] text-[#E85D75]">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-[#2D1B1E]">Telefon</h2>
                  <p className="mt-0.5 text-sm font-medium text-[#E85D75]">{PHONE_DISPLAY}</p>
                </div>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex gap-3 rounded-2xl border border-[#FFD4CC]/90 bg-white/90 p-4 shadow-sm transition-colors hover:border-[#E85D75]/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFE8ED] text-[#E85D75]">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-[#2D1B1E]">E-pošta</h2>
                  <p className="mt-0.5 text-sm font-medium text-[#E85D75]">{EMAIL}</p>
                </div>
              </a>
            </div>

            <div className="rounded-2xl border border-[#FFD4CC]/90 bg-white/90 p-5 shadow-sm sm:p-6">
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFE8ED] text-[#E85D75]">
                  <Clock className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h2 className="font-semibold text-[#2D1B1E]">Radno vreme</h2>
                  <ul className="mt-2 space-y-1 text-sm text-[#8B6B6F]">
                    {HOURS_LINES.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#FFD4CC]/90 bg-white/90 p-5 shadow-sm sm:p-6">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#8B6B6F]">Društvene mreže</h2>
              <div className="flex flex-wrap gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FFD4CC] bg-[#FFFBFC] px-4 py-2.5 text-sm font-semibold text-[#2D1B1E] transition-colors hover:border-[#E85D75]/45 hover:bg-[#FFE8ED]"
                >
                  <Instagram className="h-5 w-5 text-[#E85D75]" aria-hidden />
                  Instagram
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FFD4CC] bg-[#FFFBFC] px-4 py-2.5 text-sm font-semibold text-[#2D1B1E] transition-colors hover:border-[#E85D75]/45 hover:bg-[#FFE8ED]"
                >
                  <TikTokGlyph className="h-5 w-5 text-[#E85D75]" />
                  TikTok
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <div className="overflow-hidden rounded-2xl border border-[#FFD4CC]/90 bg-white/90 shadow-md">
              <div className="aspect-[4/3] w-full min-h-[260px] sm:min-h-[320px]">
                <iframe
                  title="Molekul na mapi — Novi Sad"
                  src={MAPS_EMBED}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
            <p className="text-center text-sm leading-relaxed text-[#8B6B6F]">
              U blizini <span className="font-medium text-[#2D1B1E]">Lidla</span>,{' '}
              <span className="font-medium text-[#2D1B1E]">JYSK-a</span>,{' '}
              <span className="font-medium text-[#2D1B1E]">Brica</span> i{' '}
              <span className="font-medium text-[#2D1B1E]">Uradi Sama</span>.
            </p>
          </motion.div>
        </div>

        {/* 4. Kontakt forma */}
        <motion.section
          className="mt-12 rounded-3xl border border-[#FFD4CC]/90 bg-white/95 p-6 shadow-sm sm:p-10"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-xl font-bold text-[#2D1B1E] sm:text-2xl">Pošalji nam poruku</h2>
          <p className="mt-2 text-sm text-[#8B6B6F]">
            Rezervacija stola, catering ili pitanje o meniju — odgovor stiže na mejl ili telefon.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="kontakt-ime" className="text-[#2D1B1E]">
                Ime
              </Label>
              <Input
                id="kontakt-ime"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tvoje ime ili naziv grupe"
                className="rounded-xl border-[#FFD4CC] bg-[#FFFBFC] focus-visible:border-[#E85D75]/50 focus-visible:ring-[#E85D75]/25"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kontakt-kontakt" className="text-[#2D1B1E]">
                Telefon ili e-pošta
              </Label>
              <Input
                id="kontakt-kontakt"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+381… ili imejl adresa"
                className="rounded-xl border-[#FFD4CC] bg-[#FFFBFC] focus-visible:border-[#E85D75]/50 focus-visible:ring-[#E85D75]/25"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kontakt-poruka" className="text-[#2D1B1E]">
                Poruka
              </Label>
              <Textarea
                id="kontakt-poruka"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Napiši nam šta te zanima…"
                rows={5}
                className="resize-y rounded-xl border-[#FFD4CC] bg-[#FFFBFC] focus-visible:border-[#E85D75]/50 focus-visible:ring-[#E85D75]/25"
              />
            </div>
            <Button
              type="submit"
              className="w-full rounded-full bg-[#E85D75] py-6 text-base font-semibold text-white shadow-md hover:bg-[#D54D65] sm:w-auto sm:px-12"
            >
              Pošalji poruku
            </Button>
          </form>
        </motion.section>

        {/* 6. Social preview + tekst */}
        <motion.section
          className="mt-14"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-lg font-bold text-[#2D1B1E] sm:text-xl">Prati Molekul</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#8B6B6F] sm:text-base">
              Zapratite nas za nove formule, specijale i slatke eksperimente.
            </p>
          </div>
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            <SocialPreviewCard href={INSTAGRAM_URL} label="Instagram" handle="@molekul.rs" accent="instagram">
              <div className="flex h-full flex-col bg-gradient-to-br from-[#FFF5F7] via-[#FFE8ED] to-[#FFD6E5] p-4">
                <div className="flex items-center gap-2">
                  <Instagram className="h-8 w-8 text-[#E85D75]" />
                  <span className="font-semibold text-[#2D1B1E]">molekul.rs</span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#8B6B6F]">
                  Fotografije novih kombinacija, iza scene iz laba i najave limitiranih serija.
                </p>
                <span className="mt-3 text-xs font-medium text-[#E85D75]">Otvori profil →</span>
              </div>
            </SocialPreviewCard>
            <SocialPreviewCard href={TIKTOK_URL} label="TikTok" handle="@molekul" accent="tiktok">
              <div className="flex h-full flex-col bg-gradient-to-br from-[#FFFBFC] via-[#FFF0F3] to-[#FFE4EA] p-4">
                <div className="flex items-center gap-2">
                  <TikTokGlyph className="h-8 w-8 text-[#2D1B1E]" />
                  <span className="font-semibold text-[#2D1B1E]">molekul</span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#8B6B6F]">
                  Kratki klipovi preliva, slojevitosti i trenutaka sa gostima — sve u jednom zalogaju.
                </p>
                <span className="mt-3 text-xs font-medium text-[#E85D75]">Otvori profil →</span>
              </div>
            </SocialPreviewCard>
          </div>
        </motion.section>

        {/* 5. CTA */}
        <motion.section
          className="mt-16 overflow-hidden rounded-3xl border border-[#E85D75]/20 bg-gradient-to-br from-[#E85D75]/10 via-white/90 to-[#FFE8ED] px-6 py-12 text-center shadow-sm sm:py-16"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-2xl font-bold text-[#2D1B1E] sm:text-3xl">Spreman za svoju sledeću formulu?</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#8B6B6F] sm:text-base">
            Započni narudžbinu na sajtu ili nas poseti uživo — čekamo te u labu.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              className="rounded-full bg-[#E85D75] px-10 py-6 text-base font-semibold text-white shadow-lg hover:bg-[#D54D65]"
            >
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
                Poseti nas
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-[#E85D75]/35 bg-white/80 px-8 font-semibold text-[#2D1B1E] hover:bg-[#FFE8ED]"
            >
              <Link to="/korak1">Kreiraj desert</Link>
            </Button>
          </div>
        </motion.section>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline" className="rounded-full border-[#E85D75]/35 bg-white/80 font-semibold">
            <Link to="/">Početna</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-[#E85D75]/35 bg-white/80 font-semibold">
            <Link to="/o-nama">O nama</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
