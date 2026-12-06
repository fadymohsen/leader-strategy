import type { Dictionary, ServiceItem, SubService } from "./i18n/en";
import { resolveSubServices } from "./subservices";

/**
 * Photos and videos are shared between languages: whatever media field an admin
 * edit changed in one language is copied to the matching entry in the other.
 */
const MEDIA = ["image", "logo", "aboutImage", "gallery", "videos", "files"] as const;

type Rec = object;
const get = (o: Rec | undefined, f: string) => (o as Record<string, unknown> | undefined)?.[f];

/** `to` with every media field that differs between `before` and `after`; null if none changed. */
function copyChanged<T extends Rec>(before: Rec, after: Rec, to: T): T | null {
  const changed = MEDIA.filter((f) => JSON.stringify(get(before, f)) !== JSON.stringify(get(after, f)));
  if (changed.length === 0) return null;
  return { ...to, ...Object.fromEntries(changed.map((f) => [f, get(after, f)])) };
}

function syncList<T extends Rec>(
  before: T[],
  after: T[],
  other: T[],
  same: (a: T, b: T) => boolean,
  match: (item: T, index: number) => number
): T[] {
  const out = [...other];
  after.forEach((item, i) => {
    const prev = before.find((p) => same(p, item));
    const j = match(item, i);
    if (!prev || !out[j]) return;
    out[j] = copyChanged(prev, item, out[j]) ?? out[j];
  });
  return out;
}

const serviceKey = (s: ServiceItem) => s.slug || s.icon;

export function syncMedia(prev: Dictionary, next: Dictionary, other: Dictionary): Dictionary {
  const items = other.services.items.map((target) => {
    const after = next.services.items.find((s) => serviceKey(s) === serviceKey(target));
    const before = prev.services.items.find((s) => serviceKey(s) === serviceKey(target));
    if (!after || !before) return target;
    let out = copyChanged(before, after, target) ?? target;

    if (after.subServices) {
      const was: SubService[] = resolveSubServices(before);
      const theirs: SubService[] = resolveSubServices(target);
      const synced = syncList(was, after.subServices, theirs, (a, b) => a.slug === b.slug, (sub, i) => {
        const j = theirs.findIndex((s) => s.slug === sub.slug);
        return j === -1 ? i : j;
      });
      if (synced.some((s, i) => s !== theirs[i])) out = { ...out, subServices: synced };
    }
    return out;
  });

  // Articles, courses and home sectors have no shared id: match across languages by position.
  const byIndex = (_: Rec, i: number) => i;
  return {
    ...other,
    services: { ...other.services, items },
    news: {
      ...(copyChanged(prev.news, next.news, other.news) ?? other.news),
      articles: syncList(prev.news.articles, next.news.articles, other.news.articles, (a, b) => a.title === b.title, byIndex),
    },
    resources: {
      ...(copyChanged(prev.resources, next.resources, other.resources) ?? other.resources),
      pages: syncList(prev.resources.pages, next.resources.pages, other.resources.pages, (a, b) => a.slug === b.slug, (page) =>
        other.resources.pages.findIndex((p) => p.slug === page.slug)
      ),
    },
    courses: {
      ...other.courses,
      items: syncList(prev.courses.items, next.courses.items, other.courses.items, (a, b) => a.title === b.title, byIndex),
    },
    home: {
      ...other.home,
      services: {
        ...other.home.services,
        items: syncList(prev.home.services.items, next.home.services.items, other.home.services.items, (a, b) => a.icon === b.icon, byIndex),
      },
    },
  };
}

/** `target` with each empty media field taken from `source`. Never overwrites; [] ("removed") is kept. */
function fill<T extends Rec>(target: T, source: Rec | undefined): T {
  const add = MEDIA.filter((f) => (get(target, f) ?? "") === "" && (get(source, f) ?? "") !== "");
  return add.length ? { ...target, ...Object.fromEntries(add.map((f) => [f, get(source, f)])) } : target;
}

/** Returns `to` itself when nothing was missing. Matches only by stable ids (slug / icon), never by position. */
export function fillMedia(to: Dictionary, from: Dictionary): Dictionary {
  let changed = false;
  const mark = <T,>(before: T, after: T) => {
    if (before !== after) changed = true;
    return after;
  };
  const items = to.services.items.map((item) => {
    const source = from.services.items.find((s) => serviceKey(s) === serviceKey(item));
    let out = fill(item, source);
    if (out.subServices && source?.subServices) {
      const subs = out.subServices.map((p) => mark(p, fill(p, source.subServices!.find((s) => s.slug === p.slug))));
      if (subs.some((p, i) => p !== out.subServices![i])) out = { ...out, subServices: subs };
    }
    return mark(item, out);
  });
  const pages = to.resources.pages.map((p) => mark(p, fill(p, from.resources.pages.find((s) => s.slug === p.slug))));
  return changed ? { ...to, services: { ...to.services, items }, resources: { ...to.resources, pages } } : to;
}
