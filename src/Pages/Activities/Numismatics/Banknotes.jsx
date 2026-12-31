import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const banknotes = [
  {
    front: "https://i.ibb.co.com/1trqQH1R/N1-BEEJ-British-India-1000-rs-KGVI-Bombay-1.jpg",
    back: "https://i.ibb.co.com/QmYp5mh3/N1-BEEJ-British-India-1000-rs-KGVI-Bombay-2.jpg",
    title: "BI-1000 Rupees (1945)",
    description: "British India 1000 Rupees note issued in 1945.",
  },
  {
    front: "https://i.ibb.co.com/NnkZs8f/423568721-2300767100128137-8357677093964001758-n.jpg",
    back: "https://i.ibb.co.com/tHyZBtf/423568721-2300767100128137-8357677093964001759-n.jpg",
    title: "Old Banknote",
    description: "A rare old banknote preserved from history.",
  },
];

export default function Banknotes() {
  const [lightbox, setLightbox] = useState({ isOpen: false, currentIndex: 0 });

  const openLightbox = (index) => setLightbox({ isOpen: true, currentIndex: index });
  const closeLightbox = () => setLightbox((prev) => ({ ...prev, isOpen: false }));
  const prevImage = (e) => {
    e?.stopPropagation();
    setLightbox((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + banknotes.length) % banknotes.length,
    }));
  };
  const nextImage = (e) => {
    e?.stopPropagation();
    setLightbox((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % banknotes.length,
    }));
  };

  useEffect(() => {
    document.body.style.overflow = lightbox.isOpen ? "hidden" : "auto";
    if (!lightbox.isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox((prev) => ({ ...prev, isOpen: false }));
      if (e.key === "ArrowLeft")
        setLightbox((prev) => ({
          ...prev,
          currentIndex: (prev.currentIndex - 1 + banknotes.length) % banknotes.length,
        }));
      if (e.key === "ArrowRight")
        setLightbox((prev) => ({
          ...prev,
          currentIndex: (prev.currentIndex + 1) % banknotes.length,
        }));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox.isOpen]);

  return (
    <div className="text-[#F2EFE9]">
      <div className="mb-6 pb-4 border-b border-[#252A34]">
        <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">Bank Notes</h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#B3AFA6] leading-relaxed max-w-3xl">
          I primarily collect British India notes alongside historical currency from former nations and regimes—each note preserves a distinct story of culture, economy, and design.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {banknotes.map((note, idx) => (
          <div
            key={note.title}
            className="flex flex-col gap-3 rounded-xl border border-[#252A34] bg-[#12151B] p-4 hover:border-[#C8A25A]/70 transition-colors cursor-pointer"
            onClick={() => openLightbox(idx)}
          >
            <div className="perspective w-full aspect-[3/2]">
              <div className="flip-card w-full h-full relative rounded-lg">
                <img
                  src={note.front}
                  alt={`${note.title} Front`}
                  referrerPolicy="no-referrer"
                  className="flip-card-front w-full h-full object-cover rounded-lg"
                />
                <img
                  src={note.back}
                  alt={`${note.title} Back`}
                  referrerPolicy="no-referrer"
                  className="flip-card-back w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>

            <div className="text-center pt-1">
              <h3 className="font-display text-lg font-medium text-[#C8A25A]">{note.title}</h3>
              <p className="text-xs text-[#7D7A72] mt-0.5">{note.description}</p>
            </div>
          </div>
        ))}
      </div>

      {lightbox.isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 overflow-y-auto"
          onClick={closeLightbox}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#252A34] bg-[#12151B]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A]"
            onClick={closeLightbox}
          >
            <X size={20} />
          </button>

          <button
            type="button"
            aria-label="Previous banknote"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#252A34] bg-[#12151B]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A]"
            onClick={prevImage}
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            aria-label="Next banknote"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#252A34] bg-[#12151B]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A]"
            onClick={nextImage}
          >
            <ChevronRight size={20} />
          </button>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full max-w-5xl px-8 sm:px-14"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <img
                src={banknotes[lightbox.currentIndex].front}
                alt={`${banknotes[lightbox.currentIndex].title} Front`}
                referrerPolicy="no-referrer"
                className="w-full max-h-[55vh] sm:max-h-[68vh] object-contain rounded-lg border border-[#252A34] bg-[#0B0D10]"
              />
              <p className="text-xs text-[#7D7A72] text-center mt-2">Front</p>
            </div>
            <div>
              <img
                src={banknotes[lightbox.currentIndex].back}
                alt={`${banknotes[lightbox.currentIndex].title} Back`}
                referrerPolicy="no-referrer"
                className="w-full max-h-[55vh] sm:max-h-[68vh] object-contain rounded-lg border border-[#252A34] bg-[#0B0D10]"
              />
              <p className="text-xs text-[#7D7A72] text-center mt-2">Back</p>
            </div>
          </div>

          <p className="font-display text-lg text-[#F2EFE9] text-center mt-5">
            {banknotes[lightbox.currentIndex].title}
          </p>
          <p className="text-sm text-[#B3AFA6] text-center mt-1 max-w-xl">
            {banknotes[lightbox.currentIndex].description}
          </p>
        </div>
      )}
    </div>
  );
}
