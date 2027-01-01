import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Mountain,
  X,
} from "lucide-react";

const SLIDE_DURATION_MS = 3800;

const mountaineeringPhotos = [
  {
    id: "stupa-peaks",
    src: "https://i.ibb.co.com/v60x5Lnq/529672306-10238698352817996-4795023224238807778-n.jpg",
    title: "Chorten Beneath the Giants",
    location: "Khumbu Ridge, Nepal",
    event: "Everest Base Camp Trek",
    elevation: "4,400 m+",
    category: "culture",
    description:
      "A whitewashed Buddhist stupa perched on a windswept alpine ridge as sunlit Himalayan peaks break above a sea of valley clouds.",
    objectPosition: "object-center",
    cropScale: "",
    featured: true,
  },
  {
    id: "ebc-solo",
    src: "https://i.ibb.co.com/Rkn702vm/504213765-10237683288442021-2039191785621477656-n.jpg",
    title: "Standing at Everest Base Camp",
    location: "Everest Base Camp, Nepal",
    event: "Everest Base Camp Trek",
    elevation: "5,364 m",
    category: "base-camp",
    description:
      "Holding the flag of Bangladesh in front of the iconic Chomolungma Base Camp boulder beneath mist-shrouded granite and glacial ice.",
    objectPosition: "object-[58%_38%]",
    cropScale: "",
    featured: true,
  },
  {
    id: "khumbu-valley",
    src: "https://i.ibb.co.com/tMDgRvc3/503621271-10237969915247512-8576625172956726378-n.jpg",
    title: "Into the Khumbu Valley",
    location: "Upper Khumbu, Nepal",
    event: "Everest Base Camp Trek",
    elevation: "4,350 m+",
    category: "trails",
    description:
      "Pausing along the stony glacial valley floor to take in the vast amphitheater of snow-covered Himalayan summits under open blue skies.",
    objectPosition: "object-[32%_center]",
    cropScale: "",
    featured: true,
  },
  {
    id: "pyramid-peak",
    src: "https://i.ibb.co.com/nq866mdJ/517937461-10238353438795361-7635985277836006309-n.jpg",
    title: "Peak Emerging from Cloud",
    location: "Sagarmatha National Park, Nepal",
    event: "Everest Base Camp Trek",
    elevation: "4,900 m+",
    category: "trails",
    description:
      "A dramatic snow-draped pyramid peak rising out of swirling storm mist above a dark winding valley and braided glacial stream.",
    objectPosition: "object-center",
    cropScale: "",
    featured: true,
  },
  {
    id: "prayer-flags",
    src: "https://i.ibb.co.com/v65Lgdfr/508620964-10237969915407516-391364425361288190-n.jpg",
    title: "Prayer Flags in the Mist",
    location: "High Pass, Khumbu Region",
    event: "Everest Base Camp Trek",
    elevation: "4,800 m+",
    category: "culture",
    description:
      "Bright Tibetan prayer flags carrying wishes across a rocky ridge cairn while shifting mountain clouds drift past sheer snow-dusted walls.",
    objectPosition: "object-center",
    cropScale: "",
    featured: false,
  },
  {
    id: "moraine-crossing",
    src: "https://i.ibb.co.com/WNmrJNz7/506236926-10237833333633057-1560844007832047618-n.jpg",
    title: "Along the Glacial Moraine",
    location: "Khumbu Glacier, Nepal",
    event: "Everest Base Camp Trek",
    elevation: "5,100 m+",
    category: "base-camp",
    description:
      "Bundled against the biting altitude wind with trekking poles ready, flanked by glacial debris and a towering ice-streaked ridge.",
    objectPosition: "object-[38%_38%]",
    cropScale: "",
    featured: true,
  },
  {
    id: "ebc-team-flag",
    src: "https://i.ibb.co.com/wZ8CSYjj/714542404-10243012417306912-762172404082595024-n.jpg",
    title: "Together at 5,364m",
    location: "Everest Base Camp, Nepal",
    event: "Everest Base Camp Trek",
    elevation: "5,364 m",
    category: "base-camp",
    description:
      "Sharing the summit milestone with a fellow trekker—raising the flag of Bangladesh in front of the Chomolungma Base Camp rock.",
    objectPosition: "object-center",
    cropScale: "scale-[1.12]",
    featured: false,
  },
  {
    id: "mountain-porters",
    src: "https://i.ibb.co.com/DPtkXTz3/514254987-10238131297441966-6815766073644839405-n.jpg",
    title: "Strength of the Trail",
    location: "Khumbu Trail, Nepal",
    event: "Everest Base Camp Trek",
    elevation: "4,000 m+",
    category: "culture",
    description:
      "High-altitude porters ascending a steep scree slope lined with dwarf alpine shrubs, quietly carrying the spirit and supplies of every expedition.",
    objectPosition: "object-[32%_46%]",
    cropScale: "",
    featured: false,
  },
];

const categoryLinks = [
  { to: "/mountaineering", slug: "all", label: "All", heading: "All Mountaineering" },
  {
    to: "/mountaineering/base-camp",
    slug: "base-camp",
    label: "Base Camp",
    heading: "Base Camp",
  },
  {
    to: "/mountaineering/trails",
    slug: "trails",
    label: "Trails & Passes",
    heading: "Trails & Passes",
  },
  {
    to: "/mountaineering/culture",
    slug: "culture",
    label: "Culture & People",
    heading: "Culture & People",
  },
];

export const Mountaineering = () => {
  const location = useLocation();
  const activeTab =
    categoryLinks.find((item) => item.to === location.pathname) || categoryLinks[0];

  const images =
    activeTab.slug === "all"
      ? mountaineeringPhotos
      : mountaineeringPhotos.filter((p) => p.category === activeTab.slug);

  const heroSlides =
    activeTab.slug === "all"
      ? mountaineeringPhotos.filter((p) => p.featured)
      : images;

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [lightbox, setLightbox] = useState({ isOpen: false, currentIndex: 0 });
  const [failedImages, setFailedImages] = useState({});
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setHeroIndex(0);
    setLightbox({ isOpen: false, currentIndex: 0 });
  }, [activeTab.slug]);

  useEffect(() => {
    if (heroPaused || shouldReduceMotion || heroSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [heroPaused, shouldReduceMotion, heroSlides.length]);

  useEffect(() => {
    if (!lightbox.isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox.isOpen, images.length]);

  const safeHeroIndex = heroIndex % heroSlides.length;
  const currentHero = heroSlides[safeHeroIndex];
  const activePhoto = lightbox.isOpen ? images[lightbox.currentIndex] : null;

  const markFailed = (id) =>
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));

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

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F2EFE9] pt-20 sm:pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Sidebar matching Photography page */}
        <aside className="lg:w-72 shrink-0 flex flex-col gap-5 lg:border-r lg:border-[#252A34] lg:pr-8 pb-5 lg:pb-0 border-b border-[#252A34] lg:border-b-0">
          <div className="flex items-start justify-between gap-4 lg:block">
            <div>
              <p className="text-xs font-medium text-[#C8A25A] mb-1.5">Expeditions</p>
              <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">
                Mountaineering
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#B3AFA6] max-w-xl">
                Everest Base Camp (5,364 m), glacial moraines, prayer-flag ridges, and quiet moments along the Khumbu trail.
              </p>
            </div>
            <Link
              to="/hobby"
              className="lg:hidden inline-flex items-center gap-1.5 rounded-md border border-[#252A34] bg-[#12151B] px-3 py-2 text-xs font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft size={14} />
              Hobbies
            </Link>
          </div>

          <nav
            aria-label="Mountaineering categories"
            className="flex flex-wrap lg:flex-col gap-2 lg:gap-1"
          >
            {categoryLinks.map((item) => {
              const active = activeTab.slug === item.slug;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-md px-3.5 py-2 lg:py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#C8A25A]/15 text-[#C8A25A] border border-[#C8A25A]/40 lg:border-transparent"
                      : "text-[#B3AFA6] border border-[#252A34] lg:border-transparent hover:bg-[#171B22] hover:text-[#F2EFE9]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            to="/hobby"
            className="hidden lg:inline-flex items-center justify-center gap-2 rounded-md border border-[#252A34] bg-[#12151B] px-4 py-2.5 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Hobbies
          </Link>
        </aside>

        {/* Main Gallery Area */}
        <main className="flex-1 min-w-0">
          {/* Animated Hero Banner with Location/Event Overlay */}
          <section
            aria-label="Featured mountain view"
            className="group relative h-[280px] sm:h-[360px] lg:h-[400px] w-full overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] mb-8"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
            onFocus={() => setHeroPaused(true)}
            onBlur={() => setHeroPaused(false)}
          >
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={currentHero.id}
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.07 }}
                animate={{ opacity: 1, scale: shouldReduceMotion ? 1 : 1 }}
                exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.02 }}
                transition={{
                  opacity: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                  scale: {
                    duration: shouldReduceMotion ? 0 : SLIDE_DURATION_MS / 1000 + 0.85,
                    ease: "easeOut",
                  },
                }}
                className="absolute inset-0"
              >
                {!failedImages[currentHero.id] ? (
                  <img
                    src={currentHero.src}
                    alt={currentHero.title}
                    referrerPolicy="no-referrer"
                    onError={() => markFailed(currentHero.id)}
                    className={`h-full w-full object-cover ${currentHero.objectPosition} ${currentHero.cropScale}`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#12151B] text-[#B3AFA6]">
                    <Mountain size={32} className="text-[#C8A25A] mb-2" />
                    <p className="font-display text-xl text-[#F2EFE9]">{currentHero.title}</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/92 via-[#0B0D10]/30 to-[#0B0D10]/10"
            />

            {heroSlides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setHeroIndex(
                      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
                    )
                  }
                  aria-label="Previous featured photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F2EFE9]/25 bg-[#0B0D10]/55 text-[#F2EFE9] opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 hover:border-[#C8A25A] hover:text-[#C8A25A] transition-all duration-200 backdrop-blur-sm"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setHeroIndex((prev) => (prev + 1) % heroSlides.length)
                  }
                  aria-label="Next featured photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F2EFE9]/25 bg-[#0B0D10]/55 text-[#F2EFE9] opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 hover:border-[#C8A25A] hover:text-[#C8A25A] transition-all duration-200 backdrop-blur-sm"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}

            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`hero-caption-${currentHero.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#C8A25A] mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} />
                      {currentHero.location}
                    </span>
                    <span aria-hidden="true" className="text-[#F2EFE9]/40">
                      ·
                    </span>
                    <span>{currentHero.event}</span>
                    <span aria-hidden="true" className="text-[#F2EFE9]/40">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-[#F2EFE9]/90">
                      {currentHero.elevation}
                    </span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-medium text-[#F2EFE9] leading-tight">
                    {currentHero.title}
                  </h2>
                </motion.div>
              </AnimatePresence>

              {heroSlides.length > 1 && (
                <div
                  className="mt-3.5 flex items-center gap-1.5 max-w-sm"
                  role="tablist"
                  aria-label="Featured mountain scenes"
                >
                  {heroSlides.map((slide, idx) => {
                    const isActive = idx === safeHeroIndex;
                    const isPast = idx < safeHeroIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${slide.title}`}
                        onClick={() => setHeroIndex(idx)}
                        className="flex-1 py-2 -my-2 focus-visible:outline-none group/bar"
                      >
                        <span className="block h-[2px] w-full overflow-hidden rounded-full bg-[#F2EFE9]/25 group-hover/bar:bg-[#F2EFE9]/45 transition-colors">
                          {isActive && !heroPaused && !shouldReduceMotion ? (
                            <motion.span
                              key={`progress-${activeTab.slug}-${safeHeroIndex}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: SLIDE_DURATION_MS / 1000,
                                ease: "linear",
                              }}
                              style={{ transformOrigin: "left" }}
                              className="block h-full w-full bg-[#C8A25A]"
                            />
                          ) : (
                            <span
                              className={`block h-full w-full bg-[#C8A25A] transition-opacity duration-300 ${
                                isActive || isPast ? "opacity-100" : "opacity-0"
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Category Heading matching Photography Gallery.jsx */}
          <div className="mb-6 pb-4 border-b border-[#252A34] flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">
              {activeTab.heading}
            </h2>
            <span className="font-mono text-xs tabular-nums text-[#7D7A72] shrink-0">
              {images.length} {images.length === 1 ? "photo" : "photos"}
            </span>
          </div>

          {/* Tight flex-wrap gallery — auto-arranges edge-to-edge with no unusual gaps */}
          <div className="flex flex-wrap gap-4">
            {images.map((img, i) => (
              <button
                key={img.id}
                type="button"
                onClick={() => openLightbox(i)}
                aria-label={`View ${img.title} — ${img.location}`}
                className="group relative flex-1 min-w-[250px] sm:min-w-[280px] h-60 sm:h-64 overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] hover:border-[#C8A25A]/75 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
              >
                {!failedImages[img.id] ? (
                  <img
                    src={img.src}
                    alt={img.title}
                    referrerPolicy="no-referrer"
                    onError={() => markFailed(img.id)}
                    className={`h-full w-full object-cover ${img.objectPosition} ${
                      img.cropScale
                        ? `${img.cropScale} group-hover:scale-[1.16]`
                        : "group-hover:scale-[1.04]"
                    } transition-transform duration-500 ease-out`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#171B22] p-6 text-center">
                    <Mountain size={24} className="text-[#C8A25A] mb-2" />
                    <span className="font-display text-base text-[#F2EFE9]">
                      {img.title}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-[#0B0D10]/25 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-xs text-[#C8A25A] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span>{img.location}</span>
                    <span aria-hidden="true" className="text-[#F2EFE9]/40">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-[#F2EFE9]/85">
                      {img.elevation}
                    </span>
                  </p>
                  <p className="mt-0.5 font-display text-base sm:text-lg font-medium text-[#F2EFE9] leading-snug truncate">
                    {img.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </main>
      </div>

      {/* Lightbox Modal matching Photography Gallery.jsx */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#252A34] bg-[#12151B]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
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
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#252A34] bg-[#12151B]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                onClick={prevImage}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#252A34] bg-[#12151B]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                onClick={nextImage}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div
            className="flex flex-col items-center w-full max-w-5xl px-4 sm:px-14"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden rounded-lg border border-[#252A34] bg-[#0B0D10] mb-4">
              {!failedImages[activePhoto.id] ? (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(activePhoto.id)}
                  className={`max-h-[72vh] w-auto max-w-full object-contain ${
                    activePhoto.cropScale || ""
                  }`}
                />
              ) : (
                <div className="w-full max-w-md aspect-[4/3] flex flex-col items-center justify-center p-10 text-center">
                  <Mountain size={32} className="text-[#C8A25A] mb-2" />
                  <p className="font-display text-lg text-[#F2EFE9]">
                    {activePhoto.title}
                  </p>
                </div>
              )}
            </div>

            <div className="text-center max-w-2xl">
              <p className="text-xs text-[#C8A25A] mb-1">
                <span className="font-mono tabular-nums">
                  {lightbox.currentIndex + 1} / {images.length}
                </span>
                <span aria-hidden="true" className="mx-2 text-[#F2EFE9]/35">
                  ·
                </span>
                <span>{activePhoto.location}</span>
                <span aria-hidden="true" className="mx-2 text-[#F2EFE9]/35">
                  ·
                </span>
                <span>{activePhoto.event}</span>
                <span aria-hidden="true" className="mx-2 text-[#F2EFE9]/35">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#F2EFE9]/90">
                  {activePhoto.elevation}
                </span>
              </p>
              <p className="font-display text-lg sm:text-xl text-[#F2EFE9]">
                {activePhoto.title}
              </p>
              {activePhoto.description && (
                <p className="text-sm text-[#B3AFA6] mt-1.5 px-4">
                  {activePhoto.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};