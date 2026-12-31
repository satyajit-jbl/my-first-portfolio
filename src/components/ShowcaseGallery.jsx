import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2 } from "lucide-react";

function GalleryImage({ src, alt, fallbackTitle, aspectClass = "aspect-[4/3]", imageClassName = "object-cover object-center" }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`${aspectClass} w-full bg-[#171B22] flex flex-col items-center justify-center p-6 text-center`}>
        <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A25A]/30 bg-[#C8A25A]/10 text-[#C8A25A]">
          <ImageIcon size={20} />
        </div>
        <p className="font-display text-base font-medium text-[#F2EFE9]">{fallbackTitle || alt}</p>
        <p className="mt-1 text-xs text-[#7D7A72]">Image coming soon</p>
      </div>
    );
  }

  return (
    <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#171B22]`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full ${imageClassName} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0B0D10]/0 group-hover:bg-[#0B0D10]/25 transition-colors duration-200 flex items-center justify-center"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A25A]/70 bg-[#0B0D10]/75 text-[#C8A25A]">
          <Maximize2 size={16} />
        </span>
      </div>
    </div>
  );
}

export default function ShowcaseGallery({
  title,
  description,
  items,
  itemLabel = "items",
  imageClassName = "object-cover object-center",
}) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [modalImgFailed, setModalImgFailed] = useState(false);

  const openModal = (index) => {
    setModalImgFailed(false);
    setSelectedIndex(index);
  };

  const closeModal = () => setSelectedIndex(null);

  const nextImage = (e) => {
    e?.stopPropagation();
    setModalImgFailed(false);
    setSelectedIndex((prev) => (prev + 1) % items.length);
  };

  const prevImage = (e) => {
    e?.stopPropagation();
    setModalImgFailed(false);
    setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setModalImgFailed(false);
        setSelectedIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        setModalImgFailed(false);
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <div className="text-[#F2EFE9]">
      {/* Section Header */}
      <div className="mb-7 pb-4 border-b border-[#252A34]">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">
            {title}
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#C8A25A]">
            {items.length} {itemLabel}
          </span>
        </div>
        {description && (
          <p className="mt-2.5 text-sm sm:text-base text-[#B3AFA6] leading-relaxed max-w-3xl">
            {description}
          </p>
        )}
      </div>

      {/* Uniform Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
        {items.map((item, idx) => (
          <article
            key={`${item.title}-${idx}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] hover:border-[#C8A25A]/70 transition-colors duration-200"
          >
            <button
              type="button"
              onClick={() => openModal(idx)}
              aria-label={`View ${item.title}`}
              className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8A25A]"
            >
              <GalleryImage
                src={item.src}
                alt={item.title}
                fallbackTitle={item.title}
                aspectClass="aspect-[4/3]"
                imageClassName={imageClassName}
              />
            </button>

            <div className="flex flex-1 flex-col p-4 sm:p-5 border-t border-[#252A34]/70">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-base sm:text-lg font-medium text-[#F2EFE9] leading-snug">
                  {item.title}
                </h3>
                {item.year && (
                  <span className="font-mono text-xs tabular-nums text-[#C8A25A] shrink-0 pt-0.5">
                    {item.year}
                  </span>
                )}
              </div>
              {item.description && (
                <p className="mt-1.5 text-sm text-[#B3AFA6] leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Full-Resolution Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#252A34] bg-[#12151B]/90 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
          >
            <X size={20} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#252A34] bg-[#12151B]/90 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#252A34] bg-[#12151B]/90 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div
            className="w-full max-w-4xl max-h-[90vh] flex flex-col items-center px-6 sm:px-14"
            onClick={(e) => e.stopPropagation()}
          >
            {!modalImgFailed && activeItem.src ? (
              <img
                src={activeItem.src}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                onError={() => setModalImgFailed(true)}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg border border-[#252A34] bg-[#0B0D10]"
              />
            ) : (
              <div className="w-full max-w-md aspect-[4/3] rounded-lg border border-[#252A34] bg-[#12151B] flex flex-col items-center justify-center p-8 text-center">
                <ImageIcon size={32} className="text-[#C8A25A] mb-3" />
                <p className="font-display text-lg text-[#F2EFE9]">{activeItem.title}</p>
                <p className="mt-1 text-xs text-[#7D7A72]">Image coming soon</p>
              </div>
            )}

            <div className="mt-5 text-center max-w-2xl">
              <p className="font-mono text-xs tabular-nums text-[#C8A25A] mb-1">
                {selectedIndex + 1} / {items.length}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-medium text-[#F2EFE9]">
                {activeItem.title}
              </h3>
              {activeItem.description && (
                <p className="mt-1.5 text-sm text-[#B3AFA6] leading-relaxed">
                  {activeItem.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
