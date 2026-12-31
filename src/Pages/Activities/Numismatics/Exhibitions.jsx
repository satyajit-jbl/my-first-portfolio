import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const exhibitions = [
  {
    src: "https://i.ibb.co.com/LD7ZM9WG/486047617-2485898645096202-5650044667561579432-n.jpg",
    title: "National Expo 2023",
    description: "Displayed my collection in National Expo 2023.",
  },
  {
    src: "https://i.ibb.co.com/HTKjncwF/486149599-2485898778429522-3350468653833891524-n.jpg",
    title: "Coin Fair 2022",
    description: "Participated in Coin Fair 2022.",
  },
  {
    src: "https://i.ibb.co.com/KzXRbz96/486358170-2485900928429307-2040540739743879862-n.jpg",
    title: "Coin Fair 2022",
    description: "Participated in Coin Fair 2022.",
  },
  {
    src: "https://i.ibb.co.com/LD7ZM9WG/486047617-2485898645096202-5650044667561579432-n.jpg",
    title: "National Expo 2023",
    description: "Displayed my collection in National Expo 2023.",
  },
  {
    src: "https://i.ibb.co.com/KzXRbz96/486358170-2485900928429307-2040540739743879862-n.jpg",
    title: "Coin Fair 2022",
    description: "Participated in Coin Fair 2022.",
  },
  {
    src: "https://i.ibb.co.com/F4YBF97H/492826730-10237136838981126-6853411759074102099-n.jpg",
    title: "Coin Fair 2022",
    description: "Participated in Coin Fair 2022.",
  },
  {
    src: "https://i.ibb.co.com/LD7ZM9WG/486047617-2485898645096202-5650044667561579432-n.jpg",
    title: "National Expo 2023",
    description: "Displayed my collection in National Expo 2023.",
  },
  {
    src: "https://i.ibb.co.com/HTKjncwF/486149599-2485898778429522-3350468653833891524-n.jpg",
    title: "Coin Fair 2022",
    description: "Participated in Coin Fair 2022.",
  },
  {
    src: "https://i.ibb.co.com/KzXRbz96/486358170-2485900928429307-2040540739743879862-n.jpg",
    title: "Coin Fair 2022",
    description: "Participated in Coin Fair 2022.",
  },
];

export default function Exhibitions() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const openModal = (index) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);
  const nextImage = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % exhibitions.length);
  };
  const prevImage = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + exhibitions.length) % exhibitions.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") setSelectedIndex((prev) => (prev + 1) % exhibitions.length);
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) => (prev - 1 + exhibitions.length) % exhibitions.length);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex]);

  return (
    <div className="text-[#F2EFE9]">
      <div className="mb-6 pb-4 border-b border-[#252A34]">
        <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">
          Exhibition Gallery
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#B3AFA6] leading-relaxed max-w-3xl">
          Photographs of exhibitions I have participated in and visited, where I had the privilege of meeting renowned collectors, photographers, and history enthusiasts celebrating the enduring legacy of currency from past civilizations.
        </p>
      </div>

      {/* Original masonry layout in natural image aspect ratios */}
      <div className="columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-4 space-y-4">
        {exhibitions.map((img, i) => (
          <button
            key={i}
            type="button"
            onClick={() => openModal(i)}
            aria-label={`View ${img.title}`}
            className="group block w-full break-inside-avoid overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] hover:border-[#C8A25A]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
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
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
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

            <img
              src={exhibitions[selectedIndex].src}
              alt={exhibitions[selectedIndex].title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[72vh] object-contain rounded-lg bg-[#0B0D10] mb-4"
            />

            <h3 className="font-display text-lg sm:text-xl font-medium text-[#C8A25A] mb-1">
              {exhibitions[selectedIndex].title}
            </h3>
            <p className="text-[#B3AFA6] text-sm sm:text-base mb-5">
              {exhibitions[selectedIndex].description}
            </p>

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
                {selectedIndex + 1} / {exhibitions.length}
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
          </div>
        </div>
      )}
    </div>
  );
}
