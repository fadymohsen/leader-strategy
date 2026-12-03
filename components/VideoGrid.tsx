import { parseVideo, type VideoSource } from "@/lib/video";
import { Reveal, RevealScale } from "./Reveal";

function Player({ video, title, className }: { video: VideoSource; title: string; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-ink shadow-[0_4px_12px_rgba(42,36,32,0.08),0_16px_32px_rgba(42,36,32,0.12)] ring-1 ring-border ${className}`}>
      {video.kind === "embed" ? (
        <iframe
          src={video.src}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <video
          // #t=0.1 makes browsers show the first frame as the poster
          src={`${video.src}#t=0.1`}
          controls
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-contain bg-ink"
        />
      )}
    </div>
  );
}

/** Responsive grid of video players: uploaded files, YouTube and Vimeo links. */
export function VideoGrid({
  videos,
  badge,
  headline,
  className = "bg-sand-raised py-16",
}: {
  videos: string[];
  badge?: string;
  headline: string;
  className?: string;
}) {
  if (videos.length === 0) return null;
  const parsed = videos.map(parseVideo);
  const shorts = parsed.filter((v) => v.kind === "embed" && v.vertical);
  const wide = parsed.filter((v) => !shorts.includes(v));

  return (
    <section className={className}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8">
        <Reveal className="mb-10 text-center">
          {badge && (
            <span className="inline-block mb-3 text-clay text-xs font-semibold uppercase tracking-widest">
              {badge}
            </span>
          )}
          <h2 className="font-display text-2xl md:text-3xl text-ink">{headline}</h2>
        </Reveal>

        {wide.length > 0 && (
          <div className={`grid gap-6 ${wide.length === 1 ? "max-w-4xl mx-auto" : "sm:grid-cols-2"}`}>
            {wide.map((v, i) => (
              <RevealScale key={`${v.src}-${i}`} delay={(i % 2) * 120}>
                <Player video={v} title={`Video ${i + 1}`} className="aspect-video" />
              </RevealScale>
            ))}
          </div>
        )}

        {/* Shorts: vertical cards in their own row */}
        {shorts.length > 0 && (
          <div className={`flex flex-wrap justify-center gap-6 ${wide.length > 0 ? "mt-6" : ""}`}>
            {shorts.map((v, i) => (
              <RevealScale key={`${v.src}-${i}`} delay={(i % 4) * 100} className="w-full max-w-[17rem]">
                <Player video={v} title={`Short ${i + 1}`} className="aspect-[9/16]" />
              </RevealScale>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
