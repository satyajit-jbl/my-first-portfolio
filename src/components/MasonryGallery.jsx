import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

function MasonryTile({ item, onClick }) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${item.title}`}
      className="group block w-full break-inside-avoid overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] hover:border-[#C8A25A]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
    >
      {failed || !item.src ? (
        <div className="aspect-[4/3] w-full bg-[#171B22] flex flex-col items-center justify-center p-6 text-center">
          <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A25A]/30 bg-[#C8A25A]/10 text-[#C8A25A]">
            <ImageIcon size={20} />
          </div>
          <p className="font-display text-base font-medium text-[#F2EFE9]">{item.title}</p>
          <p className="mt-1 text-xs text-[#7D7A72]">Image coming soon</p>
        </div>
      ) : (
        <img
          src={item.src}
          alt={item.title}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      )}
    </button>
  );
}

export default function MasonryGallery({
  title,
  description,
  items,
  columnsClass = "columns-1 sm:columns-2 md:columns-3 xl:columns-4",
  headerRight = null,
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
      <div className="mb-6 pb-4 border-b border-[#252A34]">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">
            {title}
          </h2>
          {headerRight}
        </div>
        {description && (
          <p className="mt-2.5 text-sm sm:text-base text-[#B3AFA6] leading-relaxed max-w-3xl">
            {description}
          </p>
        )}
      </div>

      {/* Natural-aspect-ratio masonry layout */}
      <div className={`${columnsClass} gap-4 space-y-4`}>
        {items.map((item, i) => (
          <MasonryTile key={`${item.title}-${i}`} item={item} onClick={() => openModal(i)} />
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl rounded-xl border border-[#252A34] bg-[#12151B] p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#252A34] bg-[#0B0D10]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
            >
              <X size={18} />
            </button>

            {!modalImgFailed && activeItem.src ? (
              <img
                src={activeItem.src}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                onError={() => setModalImgFailed(true)}
                className="w-full max-h-[72vh] object-contain rounded-lg bg-[#0B0D10] mb-4"
              />
            ) : (
              <div className="w-full aspect-[4/3] max-h-[60vh] rounded-lg border border-[#252A34] bg-[#0B0D10] flex flex-col items-center justify-center p-8 text-center mb-4">
                <ImageIcon size={32} className="text-[#C8A25A] mb-3" />
                <p className="font-display text-lg text-[#F2EFE9]">{activeItem.title}</p>
                <p className="mt-1 text-xs text-[#7D7A72]">Image coming soon</p>
              </div>
            )}

            <h3 className="font-display text-lg sm:text-xl font-medium text-[#C8A25A] mb-1">
              {activeItem.title}
            </h3>
            {activeItem.description && (
              <p className="text-[#B3AFA6] text-sm sm:text-base mb-5">
                {activeItem.description}
              </p>
            )}

            {items.length > 1 && (
              <div className="flex items-center justify-between gap-3 text-sm">
                <button
                  type="button"
                  onClick={prevImage}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#252A34] bg-[#171B22] px-4 py-2 font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                >
                  <ChevronLeft size={16} />
                  Prev
                </button>
                <span className="font-mono text-xs tabular-nums text-[#7D7A72]">
                  {selectedIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={nextImage}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#C8A25A] px-4 py-2 font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
