import type { ResourceFile } from "@/lib/i18n/en";

/** Downloadable PDF cards. */
export function PdfList({ files, locale }: { files?: ResourceFile[]; locale: string }) {
  const list = (files ?? []).filter((f) => /^https:\/\//i.test(f.url));
  if (list.length === 0) return null;
  const isAr = locale === "ar";

  return (
    <section className="bg-sand py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8">
        <h2 className="font-display text-2xl md:text-3xl text-ink mb-8">{isAr ? "ملفات للتحميل" : "Downloads"}</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((f) => (
            <li key={f.url}>
              <a
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center gap-4 rounded-xl border border-border bg-sand-raised p-4 transition-all hover:-translate-y-1 hover:border-clay"
              >
                <span aria-hidden className="rounded-lg bg-clay px-2.5 py-3 text-xs font-bold text-sand">PDF</span>
                <span dir="auto" className="min-w-0 break-words font-semibold text-ink">{f.title || "PDF"}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
