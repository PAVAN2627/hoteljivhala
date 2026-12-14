import { Star, ExternalLink } from 'lucide-react';
import { bi, reviews, site } from '@/data/content';
import { useApp } from '@/context/AppContext';

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < rating
              ? 'fill-brass text-brass'
              : 'fill-forest/15 text-forest/15 dark:fill-cream/20 dark:text-cream/20'
          }`}
        />
      ))}
    </div>
  );
}

function ReviewCard({
  name,
  rating,
  text,
  date,
  isPlaceholder,
}: {
  name: import('@/data/content').Review['name'];
  rating: number;
  text: import('@/data/content').Review['text'];
  date: import('@/data/content').Review['date'];
  isPlaceholder: boolean;
}) {
  const { lang } = useApp();
  if (!name || !text || !date) return null;
  return (
    <div className="flex w-[82vw] shrink-0 snap-start flex-col rounded-2xl border border-forest/10 bg-cream p-5 dark:border-cream/10 dark:bg-forest-dark sm:w-auto sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest font-display text-base font-bold text-cream dark:bg-terra">
            {bi(name, lang).charAt(0)}
          </span>
          <div>
            <p className="text-sm font-semibold text-forest dark:text-cream">{bi(name, lang)}</p>
            <p className="text-xs text-forest/55 dark:text-cream/55">{bi(date, lang)}</p>
          </div>
        </div>
        <Stars rating={rating} />
      </div>
      <p className="mt-4 flex-1 text-xs leading-relaxed text-forest/80 dark:text-cream/75 sm:text-sm">
        “{bi(text, lang)}”
      </p>
      {!isPlaceholder && (
        <a
          href={site.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-olive hover:text-terra dark:text-olive-light"
        >
          Google Review <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

export function Reviews() {
  const { lang } = useApp();
  return (
    <section id="reviews" className="bg-cream-dark py-16 dark:bg-forest sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra dark:text-terra-light">
              {lang === 'mr' ? 'ग्राहकांचे अभिप्राय' : 'Guest Words'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-forest text-balance dark:text-cream sm:text-4xl">
              {lang === 'mr' ? 'पाहुण्यांच्या मनातला जिव्हाळा' : 'Words from Our Guests'}
            </h2>
          </div>
          <a
            href={site.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-forest/20 px-5 py-2.5 text-xs font-semibold text-forest transition-colors hover:border-terra hover:bg-terra hover:text-white dark:border-cream/25 dark:text-cream sm:text-sm"
          >
            <Star className="h-3.5 w-3.5" />
            {lang === 'mr' ? 'Google वर अभिप्राय लिहा' : 'Write a Google Review'}
          </a>
        </div>

        <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {reviews.map((r) => (
            <ReviewCard key={r.name.en} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
