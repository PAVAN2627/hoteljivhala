import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { bi, specialties, waLink, type Specialty } from '@/data/content';
import { useApp } from '@/context/AppContext';
import { BotanicalDivider } from './Motifs';

function SpecialtyCard({ item }: { item: Specialty }) {
  const { lang } = useApp();
  return (
    <article className="group flex w-[76vw] shrink-0 flex-col overflow-hidden rounded-2xl border border-forest/10 bg-cream transition-shadow duration-300 hover:shadow-lg dark:border-cream/10 dark:bg-forest-dark sm:w-[300px] lg:w-[310px]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={bi(item.name, lang)}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-terra px-3 py-1 text-[11px] font-semibold text-white">
            {bi(item.tag, lang)}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-forest dark:text-cream">{bi(item.name, lang)}</h3>
            {item.price && (
              <span className="shrink-0 font-display text-sm font-bold text-terra-dark dark:text-terra-light">
                {item.price}
              </span>
            )}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-forest/75 dark:text-cream/70 sm:text-sm">
            {bi(item.description, lang)}
          </p>
        </div>
      </div>
    </article>
  );
}

export function Specialties() {
  const { lang } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Duplicate items for seamless continuous horizontal auto-scroll
  const loopItems = [...specialties, ...specialties];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || paused) return;

    let rafId: number;
    let lastTime = performance.now();
    const speedPxPerSec = 38;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (el.scrollWidth > el.clientWidth) {
        el.scrollLeft += speedPxPerSec * dt;
        // Reset seamlessly at half-width (end of first set)
        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  return (
    <section id="specialties" className="bg-cream-dark py-14 dark:bg-forest sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra-dark dark:text-terra-light">
              {lang === 'mr' ? 'हॉटेल जिव्हाळा खास' : 'Guest Favourites'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-forest text-balance dark:text-cream sm:text-4xl">
              {lang === 'mr' ? 'लोकप्रिय पदार्थ' : 'Popular Dishes'}
            </h2>
            <p className="mt-2 text-sm text-forest/75 dark:text-cream/75 sm:text-base">
              {lang === 'mr'
                ? 'थाळी सिस्टीम उपलब्ध · प्रत्येक थाळीत भाकरी आणि चपाती दोन्ही मिळतील.'
                : 'Thali system available · Every thali includes both Bhakri and Chapati.'}
            </p>
          </div>
          <a
            href="/menu"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-terra dark:text-cream dark:hover:text-terra-light"
          >
            {lang === 'mr' ? 'संपूर्ण मेनू पहा' : 'View full menu'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Auto-scrolling horizontal showcase (pauses on hover/touch) */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="no-scrollbar -mx-4 mt-8 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0"
        >
          {loopItems.map((s, idx) => (
            <SpecialtyCard key={`${s.name.en}-${idx}`} item={s} />
          ))}
        </div>

        <BotanicalDivider className="mt-10 text-forest dark:text-cream" />

        <div className="reveal mt-6 flex flex-col items-center gap-3 text-center">
          <p className="font-display text-base font-semibold text-forest dark:text-cream sm:text-lg">
            {lang === 'mr'
              ? 'खास आकर्षण: गावरान कोंबडा तयार करून मिळेल!'
              : 'Speciality: Gavran Kombda (Country Chicken) prepared fresh to order!'}
          </p>
          <a
            href={waLink(
              lang,
              lang === 'mr'
                ? 'नमस्कार! मला मटण/चिकन/मासे थाळी आणि गावरान कोंबड्याबद्दल माहिती हवी आहे.'
                : 'Hello! I would like to know more about your mutton/chicken/fish thali and Gavran Kombda.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-forest/25 px-6 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-terra hover:bg-terra hover:text-white dark:border-cream/25 dark:text-cream"
          >
            {lang === 'mr' ? 'थाळी / गावरान कोंबडा ऑर्डर करण्यासाठी WhatsApp करा' : 'WhatsApp to order Thali or Gavran Kombda'}
          </a>
        </div>
      </div>
    </section>
  );
}
