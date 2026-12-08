"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { NewsArticle } from "@/lib/i18n/en";
import { photoOr } from "@/lib/photo";

const ARTICLE_PHOTOS: [string, string][] = [
  ["Lawyers Conference", "/images/strategy-team.jpeg"],
  ["مؤتمر المحامين", "/images/strategy-team.jpeg"],
  ["Leadership School", "/images/leadership-school.jpeg"],
  ["مدرسة القيادة", "/images/leadership-school.jpeg"],
  ["ISP", "/images/team-lead-up-workshop.jpg"],
  ["Leader Impact Next", "/images/graduates-gathering.jpg"],
];

function resolvePhoto(article: NewsArticle): string | null {
  const match = ARTICLE_PHOTOS.find(([key]) => article.title.includes(key) || article.category.includes(key));
  return photoOr(article.image, match ? match[1] : null);
}

type Filters = {
  all: string;
  graduates: string;
  doctors: string;
  lawyers: string;
  teachers: string;
  business: string;
  media: string;
};

const SECTOR_KEYS = ["graduates", "doctors", "lawyers", "teachers", "business", "media"] as const;
type SectorKey = (typeof SECTOR_KEYS)[number];

const SECTOR_BY_SLUG: Record<string, SectorKey> = {
  "lawyers": "lawyers",
  "isp": "teachers",
  "leader-impact-next": "graduates",
  "leadership-school": "graduates",
};

interface Props {
  articles: NewsArticle[];
  filters: Filters;
  readMore: string;
  locale: string;
}

export function NewsArticlesFilter({ articles, filters, readMore, locale }: Props) {
  const [active, setActive] = useState<SectorKey | null>(null);

  const visible = active
    ? articles.filter((a) => a.slug && SECTOR_BY_SLUG[a.slug] === active)
    : articles;

  return (
    <>
      {/* ── Sector filter bar ── */}
      <div className="flex flex-wrap gap-2 mb-10">
        <button
          onClick={() => setActive(null)}
          className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
            active === null
              ? "bg-clay text-sand border-clay"
              : "bg-transparent text-ink border-border hover:border-clay hover:text-clay"
          }`}
        >
          {filters.all}
        </button>
        {SECTOR_KEYS.map((key) => (
          <button
            key={key}
            onClick={() => setActive(active === key ? null : key)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
              active === key
                ? "bg-clay text-sand border-clay"
                : "bg-transparent text-ink border-border hover:border-clay hover:text-clay"
            }`}
          >
            {filters[key]}
          </button>
        ))}
      </div>

      {/* ── Articles grid ── */}
      {visible.length === 0 ? (
        <p className="text-ink-muted text-sm text-center py-16">
          {locale === "ar" ? "لا توجد أخبار لهذا القطاع حتى الآن." : "No stories for this sector yet."}
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((article, i) => {
            const photo = resolvePhoto(article);
            const featured = i === 0 && photo && !active;
            return (
              <article
                key={article.title}
                className={`bg-sand rounded-lg overflow-hidden border border-border hover:shadow-[0_4px_12px_rgba(26,35,50,0.08),0_16px_32px_rgba(45,89,140,0.10)] transition-shadow flex flex-col ${
                  featured ? "md:col-span-2 lg:col-span-3 md:flex-row" : ""
                }`}
              >
                {photo && (
                  <div className={`relative shrink-0 ${featured ? "aspect-[16/9] md:aspect-auto md:w-2/5" : "aspect-[16/9]"}`}>
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes={featured ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-semibold px-2.5 py-1 bg-clay-soft text-clay-deep rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-ink-faint">{article.date}</span>
                  </div>
                  <h2 className="font-semibold text-ink text-lg mb-3 leading-snug flex-1">
                    {article.title}
                  </h2>
                  <p className="text-ink-muted text-sm leading-relaxed mb-5">{article.excerpt}</p>
                  {article.slug && (
                    <Link
                      href={`/${locale}/services/${article.slug}`}
                      className="self-start text-sm font-semibold text-clay hover:text-clay-deep transition-colors inline-flex items-center gap-1"
                    >
                      {readMore}
                      <span aria-hidden className="text-base">{locale === "ar" ? "←" : "→"}</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
