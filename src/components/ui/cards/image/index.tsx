import Overlay from "../../overlay";

interface GalleryImageProps {
  src: string;
  alt: string;
  className?: string;
  onSelect?: () => void;
  onLoad?: () => void;
}

export default function GalleryImage({
  src,
  alt,
  className = "",
  onSelect,
  onLoad,
}: GalleryImageProps) {
  return (
    <figure
      onClick={onSelect}
      className={`group overflow-hidden rounded-md shadow-[0_16px_34px_-8px_rgba(0,0,0,0.34),0_6px_14px_-3px_rgba(0,0,0,0.18)] hover:shadow-[0_20px_40px_-8px_rgba(0,0,0,0.4)] transition-shadow duration-300 cursor-pointer ${className}`}
    >
      <div className="relative w-full overflow-hidden">
        <Overlay mix="difference" color="#2b2b2b26" />
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={onLoad}
          className="w-full h-auto block scale-110 group-hover:scale-100 transition-transform duration-300 ease-out"
        />
      </div>
    </figure>
  );
}
