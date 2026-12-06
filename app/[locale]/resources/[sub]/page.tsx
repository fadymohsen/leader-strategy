import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";
import { photoOr } from "@/lib/photo";
import { Reveal, RevealScale } from "@/components/Reveal";
import { VideoGrid } from "@/components/VideoGrid";
import { PdfList } from "@/components/PdfList";

type Params = { locale: string; sub: string };

// Falls back to the English page when this language has none with that address.
async function load(locale: Locale, slug: string) {
  const dict = await getDictionary(locale);
  const page =
    dict.resources.pages.find((p) => p.slug === slug) ??
    (await getDictionary("en")).resources.pages.find((p) => p.slug === slug);
  return page ? { dict, page } : null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, sub } = await params;
  if (!isValidLocale(locale)) return {};
  const data = await load(locale, sub);
  if (!data) return {};
  return { title: `${data.page.title} | ${data.dict.resources.headline}`, description: data.page.intro };
}

export default async function ResourceSubPage({ params }: { params: Promise<Params> }) {
  const { locale, sub } = await params;
  if (!isValidLocale(locale)) notFound();
  const data = await load(locale, sub);
  if (!data) notFound();

  const { dict, page } = data;
  const isAr = locale === "ar";
  const hero = photoOr(page.image);
  const gallery = (page.gallery ?? []).filter(Boolean);
  const videos = (page.videos ?? []).filter(Boolean);
  const sections = (page.sections ?? []).filter((s) => s.title || s.desc);
  const empty = !page.body && !page.goal && !sections.length && !gallery.length && !videos.length && !page.files?.length;

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink text-sand min-h-[70vh] flex items-end pt-32 pb-12">
        {hero && <Image src={hero} alt="" aria-hidden priority fill sizes="100vw" className="object-cover object-[50%_45%]" />}
        {hero && <div className="absolute inset-0 bg-ink/55" />}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 hero-stagger">
          <Link href={`/${locale}/resources`} className="inline-block mb-5 text-sm text-sand/80 hover:text-sand hover:underline">
            {dict.resources.headline}
          </Link>
          <h1 className="font-display text-3xl md:text-5xl max-w-3xl">{page.title}</h1>
          {page.intro && <p className="mt-4 text-sand/85 text-base md:text-lg max-w-2xl leading-relaxed">{page.intro}</p>}
        </div>
      </section>

      {page.body && (
        <section className="bg-sand py-16">
          <Reveal className="max-w-3xl mx-auto px-6">
            <p className="text-ink-muted text-base md:text-lg leading-relaxed whitespace-pre-line">{page.body}</p>
          </Reveal>
        </section>
      )}

      {sections.length > 0 && (
        <section className="bg-sand-raised py-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 grid md:grid-cols-2 gap-6">
            {sections.map((s, i) => (
              <RevealScale key={i} delay={(i % 2) * 100} className="h-full">
                <div className="h-full bg-sand rounded-lg p-6 border border-border">
                  <h2 className="font-semibold text-ink text-lg mb-2">{s.title}</h2>
                  {s.desc && <p className="text-ink-muted text-sm leading-relaxed mb-3">{s.desc}</p>}
                  <ul className="space-y-2 list-disc ps-5 text-sm text-ink-muted marker:text-clay">
                    {s.points?.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </RevealScale>
            ))}
          </div>
        </section>
      )}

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

      <PdfList files={page.files} locale={locale} />

      <VideoGrid videos={videos} headline={isAr ? "الفيديوهات" : "Videos"} className="bg-sand-raised py-16" />

      {page.goal && (
        <section className="bg-ink py-16">
          <p className="max-w-3xl mx-auto px-6 text-center text-sand text-lg leading-relaxed">{page.goal}</p>
        </section>
      )}

      {empty && <p className="bg-sand py-24 text-center text-ink-muted">{isAr ? "المحتوى قريبًا." : "Content coming soon."}</p>}
    </>
  );
}
