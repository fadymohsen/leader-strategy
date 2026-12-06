"use client";

import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import type { GalleryItem } from "@/lib/media";
import { useT } from "../i18n";

/** News "events" photos: shared by both languages, with a caption per language. */
export function EventGalleryEditor({
  gallery,
  onChange,
  onChangePhoto,
}: {
  gallery: GalleryItem[];
  onChange: (next: GalleryItem[]) => void;
  onChangePhoto: (index: number) => void;
}) {
  const t = useT();

  function moveGallery(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= gallery.length) return;
    const copy = [...gallery];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    onChange(copy);
  }

  return (
          <div className="grid md:grid-cols-2 gap-4">
            {gallery.map((item, idx) => (
              <div
                key={item.id || idx}
                className="border border-border rounded-xl p-4 bg-sand-raised flex gap-4 items-start"
              >
                <div className="w-28 h-28 rounded-lg overflow-hidden bg-ink/5 shrink-0 relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.altEn} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-2.5 min-w-0">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted uppercase">
                      {t("English Caption")}
                    </label>
                    <input
                      type="text"
                      value={item.altEn}
                      onChange={(e) => {
                        const next = [...gallery];
                        next[idx] = { ...item, altEn: e.target.value };
                        onChange(next);
                      }}
                      className="w-full px-3 py-1.5 text-sm bg-white border border-border-strong rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted uppercase">
                      {t("Arabic Caption")}
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={item.altAr}
                      onChange={(e) => {
                        const next = [...gallery];
                        next[idx] = { ...item, altAr: e.target.value };
                        onChange(next);
                      }}
                      className="w-full px-3 py-1.5 text-sm bg-white border border-border-strong rounded-md"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onChangePhoto(idx)}
                      className="px-2.5 py-1.5 bg-clay text-sand text-sm font-semibold rounded-md hover:bg-clay-deep"
                    >
                      {t("Change Photo")}
                    </button>
                    <button
                      type="button"
                      onClick={() => moveGallery(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 border border-border-strong rounded-md disabled:opacity-40"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveGallery(idx, 1)}
                      disabled={idx === gallery.length - 1}
                      className="p-1.5 border border-border-strong rounded-md disabled:opacity-40"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onChange(gallery.filter((_, i) => i !== idx))}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-md ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
  );
}
