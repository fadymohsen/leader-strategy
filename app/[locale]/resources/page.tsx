import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { buildMetadata, pageMeta } from "@/lib/seo/metadata";
import { Reveal, RevealScale } from "@/components/Reveal";
import { VideoGrid } from "@/components/VideoGrid";
import { PdfList } from "@/components/PdfList";
import Image from "next/image";
import { SubServiceCards } from "@/components/SubServiceCards";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildMetadata({ locale, slug: "resources", ...pageMeta.resources });
}

export default async function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const { resources } = await getDictionary(locale);
  const isAr = locale === "ar";
  const videos = resources.videos.filter(Boolean);
  const gallery = resources.gallery.filter(Boolean);
  const items = resources.items.filter((i) => i.title || i.body);

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink text-sand py-24">
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 hero-stagger">
          <h1 className="font-display text-3xl md:text-5xl">{resources.headline}</h1>
          <p className="mt-4 text-sand/80 text-base md:text-lg max-w-2xl leading-relaxed">{resources.intro}</p>
        </div>
      </section>

      <SubServiceCards
        item={{ tags: [], subServices: resources.pages.filter((p) => p.title) }}
        locale={locale}
        base={`/${locale}/resources`}
        badge={resources.headline}
        headline={isAr ? "استكشف المصادر" : "Explore the resources"}
      />

      <VideoGrid videos={videos} headline={isAr ? "الفيديوهات" : "Videos"} className="bg-sand py-16" />

      {gallery.length > 0 && (
        <section className="bg-sand py-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((src, i) => (
              <div key={`${src}-${i}`} className="relative photo-tile aspect-[4/3] rounded-lg overflow-hidden">
                <Image src={src} alt="" fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      <PdfList files={resources.files} locale={locale} />

      {items.length > 0 && (
        <section className="bg-sand-raised py-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 grid md:grid-cols-2 gap-6">
            {items.map((item, i) => (
              <RevealScale key={i} delay={(i % 2) * 100} className="h-full">
                <article className="h-full bg-sand rounded-xl p-6 border border-border">
                  <h2 className="font-display text-xl text-ink mb-3">{item.title}</h2>
                  <p className="text-ink-muted leading-relaxed whitespace-pre-line">{item.body}</p>
                  {item.link && /^(https?:\/\/|\/)/i.test(item.link) && (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-clay hover:underline">
                      {isAr ? "اقرأ المزيد" : "Read more"}
                    </a>
                  )}
                </article>
              </RevealScale>
            ))}
          </div>
        </section>
      )}

      {videos.length === 0 && items.length === 0 && resources.pages.length === 0 && (
        <section className="bg-sand py-24">
          <Reveal className="text-center">
            <p className="text-ink-muted">{isAr ? "المحتوى قريبًا." : "Content coming soon."}</p>
          </Reveal>
        </section>
      )}
    </>
  );
}
