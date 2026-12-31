import { useState, useEffect } from "react";

const gears = [
  {
    src: "https://i.ibb.co.com/QvBjV7mm/61-HY1u4-Gm-GL-AC-UY1000.jpg",
    title: "Running Belt with Hydration Bottle",
    description: "A must-have for runners who go the distance. This belt keeps water within easy reach and essentials safe with bounce-free comfort. Whether it’s a short jog or a marathon, hydration is always at hand.",
  },
  {
    src: "https://i.ibb.co.com/QjvVmDn5/545463451-2065088194231945-1364621693800788562-n.jpg",
    title: "ASICS - SUPERBLAST 2",
    description: "The SUPERBLAST shoe is the newest hero of the BLAST series. It creates a lightweight and responsive ride that makes it functional for long runs, tempo runs, and everything in between.",
  },
  {
    src: "https://i.ibb.co.com/PZ5bLW0D/1012b904-001-3-1.jpg",
    title: "ASICS - GEL-KAYANO™ 32 LUXE",
    description: "FF BLAST™ PLUS foam midsole is combined with a higher midsole stack height while reducing it's weight to provide a more balanced experience making training feel smoother and more comfortable.",
  },
  {
    src: "https://i.ibb.co.com/kgMkWyCh/clip-image00140.jpg",
    title: "Amazfit Cheetah Pro GPS Watch",
    description: "Track my runs with precision using the Amazfit Cheetah Pro GPS Watch. Features include real-time GPS tracking, heart rate monitoring, activity insights, and long battery life — My ultimate running companion.",
  },
  {
    src: "https://i.ibb.co.com/dsmcd6bB/GX0709-HM2.jpg",
    title: "Adidas DURAMO SL",
    description: "Comfort meets performance in these versatile running shoes. With a sleek design, responsive midsole, and durable outsole, the DURAMO SL keeps me moving mile after mile.",
  },
];

export default function MyRunningGears() {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    images: [],
    currentIndex: 0,
  });

  const openLightbox = (index) =>
    setLightbox({ isOpen: true, images: gears, currentIndex: index });
  const closeLightbox = () =>
    setLightbox({ ...lightbox, isOpen: false });
  const prevImage = (e) => {
    e.stopPropagation();
    setLightbox({
      ...lightbox,
      currentIndex:
        (lightbox.currentIndex - 1 + lightbox.images.length) %
        lightbox.images.length,
    });
  };
  const nextImage = (e) => {
    e.stopPropagation();
    setLightbox({
      ...lightbox,
      currentIndex:
        (lightbox.currentIndex + 1) % lightbox.images.length,
    });
  };

  useEffect(() => {
    document.body.style.overflow = lightbox.isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [lightbox.isOpen]);

  return (
    <div className="text-[#F2EFE9]">
      <div className="mb-6 pb-4 border-b border-[#252A34]">
        <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">
          My Running Gears
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#B3AFA6] leading-relaxed max-w-3xl">
          A curated collection of my favorite running essentials: shoes, GPS watch, and hydration gear tested on the road and race day.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
        {gears.map((item, idx) => (
          <div
            key={item.title}
            onClick={() => openLightbox(idx)}
            className="flex flex-col rounded-xl border border-[#252A34] bg-[#12151B] overflow-hidden cursor-pointer hover:border-[#C8A25A]/70 transition-colors"
          >
            <div className="w-full h-52 sm:h-56 bg-[#171B22] p-4 flex items-center justify-center">
              <img
                src={item.src}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain rounded-md"
              />
            </div>
            <div className="p-5 flex-1">
              <h3 className="font-display text-lg font-medium text-[#C8A25A]">
                {item.title}
              </h3>
              {item.description && (
                <p className="text-[#B3AFA6] text-sm mt-2 leading-relaxed">{item.description}</p>
              )}
            </div>
          </div>
        ))}

        {/* Lightbox */}
        {lightbox.isOpen && (
          <div
            className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center z-50 p-4"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 text-white text-3xl font-bold hover:text-indigo-400"
              onClick={closeLightbox}
            >
              ✕
            </button>
            <button
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white font-bold hover:text-indigo-400 text-4xl p-2"
              onClick={prevImage}
            >
              ‹
            </button>
            <button
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white font-bold hover:text-indigo-400 text-4xl p-2"
              onClick={nextImage}
            >
              ›
            </button>

            <img
              src={lightbox.images[lightbox.currentIndex].src}
              alt={lightbox.images[lightbox.currentIndex].title}
              className="w-full max-h-[80vh] object-contain rounded-lg shadow-lg mb-4"
            />
            <p className="text-white text-lg text-center">
              {lightbox.images[lightbox.currentIndex].title}
            </p>
            {lightbox.images[lightbox.currentIndex].description && (
              <p className="text-gray-300 text-sm text-center mt-2 px-4">
                {lightbox.images[lightbox.currentIndex].description}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
