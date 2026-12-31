import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Gallery({ title, images }) {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    currentIndex: 0,
  });

  const openLightbox = (index) => setLightbox({ isOpen: true, currentIndex: index });
  const closeLightbox = () => setLightbox({ isOpen: false, currentIndex: 0 });

  const nextImage = (e) => {
    e?.stopPropagation();
    setLightbox((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % images.length,
    }));
  };

  const prevImage = (e) => {
    e?.stopPropagation();
    setLightbox((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + images.length) % images.length,
    }));
  };

  useEffect(() => {
    if (!lightbox.isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setLightbox({ isOpen: false, currentIndex: 0 });
      } else if (e.key === "ArrowRight") {
        setLightbox((prev) => ({
          ...prev,
          currentIndex: (prev.currentIndex + 1) % images.length,
        }));
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) => ({
          ...prev,
          currentIndex: (prev.currentIndex - 1 + images.length) % images.length,
        }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox.isOpen, images.length]);

  return (
    <div className="relative">
      <div className="mb-6 pb-4 border-b border-[#252A34] flex items-baseline justify-between gap-4">
        <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">
          {title}
        </h2>
        <span className="font-mono text-xs tabular-nums text-[#7D7A72] shrink-0">
          {images.length} {images.length === 1 ? "photo" : "photos"}
        </span>
      </div>

      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            onClick={() => openLightbox(i)}
            className="group block w-full overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] hover:border-[#C8A25A]/70 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
          >
            <img
              src={img.src}
              alt={img.title}
              referrerPolicy="no-referrer"
              className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightbox.isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#252A34] bg-[#12151B]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
          >
            <X size={20} />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#252A34] bg-[#12151B]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                onClick={prevImage}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#252A34] bg-[#12151B]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                onClick={nextImage}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div
            className="flex flex-col items-center w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[lightbox.currentIndex].src}
              alt={images[lightbox.currentIndex].title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[78vh] object-contain rounded-lg border border-[#252A34] mb-4"
            />
            <p className="font-display text-lg text-[#F2EFE9] text-center">
              {images[lightbox.currentIndex].title}
            </p>
            {images[lightbox.currentIndex].description && (
              <p className="text-sm text-[#B3AFA6] text-center mt-1.5 max-w-2xl px-4">
                {images[lightbox.currentIndex].description}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
