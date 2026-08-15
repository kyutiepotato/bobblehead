import { useEffect, useRef } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";

export type Photo = { src: string; caption: string; w?: number; h?: number };

/** Polaroid gallery with PhotoSwipe lightbox and swipe support. */
export function Gallery({ photos, id }: { photos: Photo[]; id: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lightbox = new PhotoSwipeLightbox({
      gallery: `#${id}`,
      children: "a",
      pswpModule: () => import("photoswipe"),
      bgOpacity: 0.92,
    });
    lightbox.init();
    return () => lightbox.destroy();
  }, [id]);

  return (
    <div ref={rootRef} id={id} className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
      {photos.map((p, i) => {
        const rot = (i % 2 === 0 ? -1 : 1) * (1 + (i % 3));
        return (
          <a
            key={p.src + i}
            href={p.src}
            data-pswp-width={p.w ?? 1024}
            data-pswp-height={p.h ?? 768}
            className="group block bg-cream p-3 pb-8 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.35)]
                       transition-transform duration-300 hover:rotate-0 hover:-translate-y-1"
            style={{ transform: `rotate(${rot}deg)` }}
            aria-label={p.caption}
          >
            <img
              src={p.src}
              alt={p.caption}
              loading="lazy"
              width={1024}
              height={768}
              className="w-full aspect-[4/3] object-cover"
            />
            <p className="hand text-xl text-ink mt-2 text-center leading-tight">{p.caption}</p>
          </a>
        );
      })}
    </div>
  );
}
