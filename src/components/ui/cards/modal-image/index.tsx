import { createPortal } from "react-dom";
import { X } from "lucide-react";
import Overlay from "../../overlay";
import Miu from "../../../../assets/img/Mi.png";
import type { GalleryItem } from "../../../../estaticos/galeria";

interface ImageModalProps {
  image: GalleryItem | null;
  onClose: () => void;
}

export default function ImageModal({ image, onClose }: ImageModalProps) {
  if (!image) return null;

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-fit max-h-[88vh] flex flex-col gap-2.5 rounded-md bg-white p-2.5 shadow-[0_20px_44px_-8px_rgba(0,0,0,0.45),0_8px_18px_-4px_rgba(0,0,0,0.25)]"
      >
        <div className="w-full flex items-center justify-start px-0.5">
          <div className="flex items-center gap-2">
            <img
              src={Miu}
              alt="Miu"
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-xs font-semibold text-neutral-900">
                Isaac V.
              </span>
              <span className="text-[11px] text-neutral-500">
                Proyecto personal
              </span>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[4px] max-h-[68vh] flex items-center justify-center">
          <Overlay mix="difference" color="#2b2b2b26" />
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[68vh] w-auto max-w-full object-contain block"
          />
        </div>

        <div className="w-full flex items-center justify-between gap-4 px-0.5 mt-1">
          <p
            style={{ fontFamily: '"Raleway Variable", sans-serif' }}
            className="text-xs font-semibold tracking-[0.015em] text-neutral-900 truncate"
          >
            {image.description ? `"${image.description}"` : ""}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-neutral-900 text-white text-sm hover:bg-neutral-800 transition-colors cursor-pointer shrink-0"
          >
            <span>Cerrar</span>
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
