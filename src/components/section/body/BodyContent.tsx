import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";
import GalleryColumn from "../../ui/columnas/galeria";
import GalleryImage from "../../ui/cards/image";
import {
  catItems,
  csItems,
  psItems,
  type GalleryItem,
} from "../../../estaticos/galeria";
import ImageModal from "../../ui/cards/modal-image";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function BodyContent() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [loadedCount, setLoadedCount] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);

  const handleImageLoad = () => {
    setLoadedCount((prev) => prev + 1);
  };

  // Pausa el "scroll" al momento de abrir el modal
  useEffect(() => {
    const smoother = ScrollSmoother.get();
    if (!smoother) return;
    smoother.paused(Boolean(selectedImage));
  }, [selectedImage]);

  // Recalcula ScrollTrigger cuando cargan imágenes de distintas proporciones
  useEffect(() => {
    if (loadedCount > 0) {
      ScrollTrigger.refresh();
    }
  }, [loadedCount]);

  useGSAP(
    () => {
      const tracks = [
        { el: col1Ref.current, from: -2.5, to: 2.5 },
        { el: col2Ref.current, from: 2.5, to: -2.5 },
        { el: col3Ref.current, from: -1.2, to: 1.2 },
      ];

      tracks.forEach(({ el, from, to }) => {
        if (!el) return;

        gsap.fromTo(
          el,
          { yPercent: from },
          {
            yPercent: to,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="body-gallery w-full flex justify-center bg-white text-neutral-900 px-3 md:px-6 lg:px-8 py-10 mt-[100px]"
    >
      <div className="w-full max-w-[1200px] mx-auto grid grid-cols-12 gap-2.5 md:gap-3 items-start">
        <GalleryColumn
          ref={col1Ref}
          className="col-span-12 md:col-span-6 lg:col-span-4"
        >
          {catItems.map((item) => (
            <GalleryImage
              key={item.id}
              src={item.src}
              alt={item.alt}
              onLoad={handleImageLoad}
              onSelect={() => setSelectedImage(item)}
            />
          ))}
        </GalleryColumn>

        <GalleryColumn
          ref={col2Ref}
          className="col-span-12 md:col-span-6 lg:col-span-4"
        >
          {csItems.map((item) => (
            <GalleryImage
              key={item.id}
              src={item.src}
              alt={item.alt}
              onLoad={handleImageLoad}
              onSelect={() => setSelectedImage(item)}
            />
          ))}
        </GalleryColumn>

        <GalleryColumn
          ref={col3Ref}
          className="col-span-12 md:col-span-6 lg:col-span-4"
        >
          {psItems.map((item) => (
            <GalleryImage
              key={item.id}
              src={item.src}
              alt={item.alt}
              onLoad={handleImageLoad}
              onSelect={() => setSelectedImage(item)}
            />
          ))}
        </GalleryColumn>
      </div>

      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
}
