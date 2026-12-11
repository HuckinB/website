import { useEffect } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/pro-duotone-svg-icons";
import type { Photo } from "@/data/site";

export function Lightbox({ photo, onClose }: { photo: Photo | null; onClose: () => void }) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [photo, onClose]);

  if (!photo) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={photo.caption} onClick={onClose} className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
      <button type="button" onClick={onClose} aria-label="Close preview" className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20">
        <FontAwesomeIcon icon={faXmark} className="h-5 w-5" />
      </button>
      <figure onClick={(e) => e.stopPropagation()} className="max-h-full cursor-default bg-white p-3 pb-4 shadow-2xl shadow-black/60">
        <Image src={photo.src} alt={`${photo.event}: ${photo.caption}`} width={photo.width} height={photo.height} sizes="90vw" priority className="h-auto max-h-[78vh] w-auto max-w-[90vw] object-contain" />
        <figcaption className="px-1 pt-3 text-[#222]">
          <span className="block font-hand text-2xl leading-6">{photo.caption}</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#777]">{photo.event}</span>
        </figcaption>
      </figure>
    </div>
  );
}
