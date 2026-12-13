import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { buildMetadata, pageMeta } from "@/lib/seo/metadata";
import { HomeJsonLd } from "@/components/JsonLd";
import { Reveal, RevealSlide, RevealScale } from "@/components/Reveal";
import { serviceSlug, resolveServiceView } from "@/lib/services";
import { getSiteMedia } from "@/lib/media";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildMetadata({ locale, slug: "", ...pageMeta.home });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const [dict, enDict, media] = await Promise.all([getDictionary(locale), getDictionary("en"), getSiteMedia()]);
  const { home } = dict;

  // each sector row shows its service's own photo, so admin photo edits carry here too
  const sectorPhoto = (slug: string | null) => {
    const item = dict.services.items.find((s) => serviceSlug(s) === slug);
    if (!slug || !item) return null;
    return resolveServiceView(item, media, enDict.services.items.find((s) => serviceSlug(s) === slug)).hero;
  };

  return (
    <>
      <HomeJsonLd locale={locale} />

      {/* ── Hero: editorial masthead, bottom-anchored, one CTA + one text link ── */}
      <section className="grain relative overflow-hidden bg-ink text-sand min-h-dvh flex items-center">
        {media["home.hero"] && (
          <Image
          src={media["home.hero"]}
          alt={dict.news.gallery.strategyTeam}
          priority
          fill
          sizes="100vw"
          className="object-cover object-[50%_60%]"
        />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />

        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 pt-24 pb-16 w-full">
          <div className="max-w-2xl hero-stagger">
            <h1 className="font-display text-hero leading-[1.15] tracking-tight mb-6 whitespace-pre-line drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              {home.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-sand/90 mb-8 max-w-2xl leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
              {home.hero.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-8">
              <Link
                href={`/${locale}/services`}
                className="px-8 py-3.5 bg-clay hover:bg-clay-deep text-sand font-semibold rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(26,35,50,0.08),0_16px_32px_rgba(45,89,140,0.25)]"
              >
                {home.hero.cta}
              </Link>
              <Link
                href={`/${locale}/about`}
                className="group inline-flex items-center gap-2 text-sand font-semibold hover:text-clay-soft transition-colors duration-200"
              >
                {home.hero.ctaSecondary}
                <span className="rtl:-scale-x-100 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">→</span>
              </Link>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.facebook.com/share/1AA6xBGkno/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-sand/70 hover:text-sand transition-colors duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/ontarget_youth?fqnt=MTA5eGoxd3I1MzNzdA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-sand/70 hover:text-sand transition-colors duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ribbon ── */}
      <section className="bg-ink border-t border-white/10 py-12">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {home.stats.map((stat, i) => (
              <RevealScale key={stat.label} delay={i * 100}>
                <div className="text-center md:border-s md:border-white/10 md:first:border-0">
                  <p className="font-display text-3xl md:text-4xl text-gold mb-1">{stat.value}</p>
                  <p className="text-sand/60 text-xs uppercase tracking-widest">{stat.label}</p>
                </div>
              </RevealScale>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pillars: how we build leaders, three dimensions ── */}
      <section className="bg-sand-raised py-24">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-8">
          <Reveal className="mb-14 max-w-2xl">
            <span className="inline-block mb-3 text-clay text-xs font-semibold uppercase tracking-widest">
              {home.pillars.badge}
            </span>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed">{home.pillars.intro}</p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-10 md:gap-8 mb-12">
            {home.pillars.items.map((item, i) => (
              <RevealScale key={item.title} delay={i * 120}>
                <div className="group p-6 rounded-xl border border-transparent hover:border-clay/20 hover:bg-sand/50 transition-all duration-300">
                  <span className="font-display text-4xl text-clay/70 group-hover:text-clay block mb-3 transition-colors duration-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-semibold text-ink text-lg mb-2">{item.title}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              </RevealScale>
            ))}
          </div>

          <Reveal className="border-t border-border pt-8">
            <p className="font-display text-base md:text-xl text-ink leading-relaxed max-w-2xl">{home.pillars.goal}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Sectors: a ledger, not a card grid ── */}
      <section className="bg-sand py-24">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-8">
          <Reveal className="mb-12 max-w-xl">
            <h2 className="font-display text-section-heading text-ink mb-3">
              {home.services.headline}
            </h2>
            <p className="text-ink-muted text-base md:text-lg">{home.services.sub}</p>
          </Reveal>

          <div className="border-t border-border">
            {home.services.items.map((item, i) => {
              const photo = sectorPhoto(serviceSlug(item));
              return (
                <RevealSlide key={item.title} delay={i * 100}>
                  <Link
                    href={
                      serviceSlug(item)
                        ? `/${locale}/services/${serviceSlug(item)}`
                        : `/${locale}/services`
                    }
                    className="group grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-[3rem_1fr_auto] items-center gap-4 md:gap-8 py-7 border-b border-border hover:border-clay hover:ps-2 transition-all duration-300"
                  >
                    <span className="font-display text-xl text-ink-faint group-hover:text-clay transition-colors duration-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink text-lg mb-1 group-hover:text-clay transition-colors duration-300">{item.title}</h3>
                      <p className="text-ink-muted text-sm leading-relaxed max-w-md hidden sm:block">{item.desc}</p>
                    </div>
                    {photo ? (
                      <span className="relative block w-24 md:w-44 aspect-[4/3] overflow-hidden rounded-lg bg-sand-raised">
                        <Image src={photo} alt="" fill sizes="(min-width: 768px) 176px, 96px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                      </span>
                    ) : (
                      <span aria-hidden className="inline-block text-sm font-semibold text-ink-faint group-hover:text-clay rtl:-scale-x-100">→</span>
                    )}
                  </Link>
                </RevealSlide>
            );
            })}
          </div>

          <div className="mt-10">
            <Link
              href={`/${locale}/services`}
              className="group inline-flex items-center gap-2 text-clay font-semibold border-b border-clay/30 pb-0.5 hover:border-clay transition-colors"
            >
              {home.services.cta}
              <span className="rtl:-scale-x-100 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA: asymmetric close, one statement + one action ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-clay via-clay-deep to-clay py-20">
        <Reveal className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="font-display text-2xl md:text-3xl leading-tight text-sand mb-3">
              {home.cta.headline}
            </h2>
            <p className="text-sand/80 text-base md:text-lg">
              {home.cta.body}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href={`/${locale}/contact`}
              className="px-8 py-3.5 bg-ink hover:bg-ink/90 text-sand font-semibold rounded-md text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(26,35,50,0.15),0_16px_32px_rgba(26,35,50,0.2)]"
            >
              {home.cta.donate}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="group inline-flex items-center justify-center gap-2 text-sand font-semibold hover:text-ink transition-colors duration-200"
            >
              {home.cta.volunteer}
              <span className="rtl:-scale-x-100 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">→</span>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
