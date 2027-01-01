// import { useState } from "react";
// import { motion } from "framer-motion";
// import { HashLink } from "react-router-hash-link";
// import { ArrowDownRight } from "lucide-react";

// const highlights = [
//   { value: "15+ Years", label: "Banking & Finance Background" },
//   { value: "MERN Stack", label: "React · Node.js · MongoDB" },
//   { value: "4 Shipped", label: "Full-Stack Web Applications" },
//   { value: "5 Pursuits", label: "Coins · Stamps · Runs · Lens · Tanks" },
// ];

// export const Hero = () => {
//   const [imgError, setImgError] = useState(false);

//   return (
//     <section
//       id="home"
//       className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24"
//     >
//       {/* Asymmetric Split Hero */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
//         {/* Left: Typographic Anchor */}
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//           className="lg:col-span-7 flex flex-col justify-center"
//         >
//           <p className="text-xs sm:text-sm font-medium text-[#C8A25A] tracking-wide mb-4 sm:mb-5">
//             Banker | Full-Stack Developer | Endurance Athlete | Numismatist & Philatelist
//           </p>

//           <h1 className="font-display text-[clamp(2rem,5.2vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-[#F2EFE9] max-w-xl">
//             Stay curious, Stay disciplined, Never stop growing.
//           </h1>
//           {/* <h1 className="font-display text-[clamp(2rem,5.2vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-[#F2EFE9] max-w-xl">
//             Stay curious, <br />Stay disciplined, <br />Never stop growing.
//           </h1> */}

//           <p className="mt-5 sm:mt-6 text-[15px] sm:text-base md:text-lg leading-relaxed text-[#B3AFA6] max-w-xl">
//             I’m Satyajit Ghosh—a MERN stack engineer with a foundation in Mathematics, an MBA in Finance, and 15 years in banking. Away from the keyboard, I collect rare coins and stamps, run marathons, shoot documentary photography, and craft planted aquariums.
//           </p>

//           <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
//             <HashLink
//               smooth
//               to="/#projects"
//               className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#C8A25A] px-6 py-3 min-h-[44px] text-sm font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10]"
//             >
//               View Projects
//               <ArrowDownRight size={16} />
//             </HashLink>

//             <HashLink
//               smooth
//               to="/#contact"
//               className="inline-flex w-fit items-center gap-1.5 border-b border-[#343B48] pb-1 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors duration-200 whitespace-nowrap"
//             >
//               Get in Touch
//             </HashLink>
//           </div>
//         </motion.div>

//         {/* Right: Framed Portrait */}
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
//           className="lg:col-span-5 flex justify-center lg:justify-stretch"
//         >
//           <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] sm:aspect-[5/6] lg:aspect-auto lg:h-full lg:min-h-[460px] rounded-xl overflow-hidden border border-[#252A34] bg-[#12151B]">
//             {!imgError ? (
//               <>
//                 <img
//                   src="/profilePic.jpg"
//                   alt="Satyajit Ghosh portrait"
//                   referrerPolicy="no-referrer"
//                   onError={() => setImgError(true)}
//                   className="h-full w-full object-cover object-top"
//                 />
//                 <div
//                   aria-hidden="true"
//                   className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0D10]/85 via-[#0B0D10]/30 to-transparent"
//                 />
//               </>
//             ) : (
//               <div className="flex h-full w-full flex-col items-center justify-center bg-[#12151B] text-[#B3AFA6] p-8">
//                 <span className="font-display text-5xl text-[#C8A25A]">SG</span>
//                 <span className="mt-3 text-sm text-[#7D7A72]">Satyajit Ghosh</span>
//               </div>
//             )}

//             <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#F2EFE9]/90">
//               <span className="font-medium">Satyajit Ghosh</span>
//               <span className="text-[#C8A25A]">Bangladesh</span>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       {/* Full-Width Proof Strip Below Split */}
//       <div className="mt-12 sm:mt-14 pt-7 sm:pt-8 border-t border-[#252A34] grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6 lg:gap-x-8">
//         {highlights.map((item, idx) => (
//           <div
//             key={item.value}
//             className={`${
//               idx > 0 ? "lg:border-l lg:border-[#252A34] lg:pl-8" : ""
//             }`}
//           >
//             <p className="font-display text-xl sm:text-2xl font-medium text-[#F2EFE9] tabular-nums">
//               {item.value}
//             </p>
//             <p className="mt-1 text-xs sm:text-sm text-[#7D7A72]">
//               {item.label}
//             </p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HashLink } from "react-router-hash-link";
import { ArrowDownRight, ChevronLeft, ChevronRight } from "lucide-react";

import numismaticsImg from "../assets/numismaticsHero.jpg";
import philatelyImg from "../assets/philatelyHero.jpg";
import runImg from "../assets/run.jpg";
import photographyImg from "../assets/photography.jpg";
import plantedtankImg from "../assets/plantedtank.jpg";

const SLIDE_DURATION_MS = 4500;

const highlights = [
  { value: "15+ Years", label: "Banking & Finance Background" },
  { value: "MERN Stack", label: "React · Node.js · MongoDB" },
  { value: "20+ Years", label: "Collecting Coins · Stamps · Banknotes · Historical Documents" },
  { value: "100 KM", label: "Passionate Ultra Runner · Completed 100K" },
];

const heroSlides = [
  {
    src: "/profilePic.jpg",
    alt: "Satyajit Ghosh portrait",
    title: "Satyajit Ghosh",
    subtitle: "Bangladesh",
    objectPosition: "object-top",
  },
  {
    src: numismaticsImg,
    alt: "Historical coins and currency collection",
    title: "Numismatics",
    subtitle: "Coins & Currency",
    objectPosition: "object-center",
  },
  {
    src: philatelyImg,
    alt: "Rare postage stamps and philatelic collection",
    title: "Philately",
    subtitle: "Stamps & Covers",
    objectPosition: "object-center",
  },
  {
    src: runImg,
    alt: "Long-distance marathon running",
    title: "Marathon Running",
    subtitle: "Endurance & Races",
    objectPosition: "object-center",
  },
  {
    src: photographyImg,
    alt: "Documentary and travel photography",
    title: "Photography",
    subtitle: "Light & Stories",
    objectPosition: "object-center",
  },
  {
    src: plantedtankImg,
    alt: "Planted aquarium aquascape",
    title: "Planted Tank",
    subtitle: "Living Ecosystems",
    objectPosition: "object-center",
  },
];

export const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState({});
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const goToPrev = () =>
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const goToNext = () =>
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);

  const currentSlide = heroSlides[activeIndex];
  const currentFailed = Boolean(failedSlides[activeIndex]);

  return (
    <section
      id="home"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24"
    >
      {/* Asymmetric Split Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
        {/* Left: Typographic Anchor */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <p className="text-xs sm:text-sm font-medium text-[#C8A25A] tracking-wide mb-4 sm:mb-5">
            Banker | Full-Stack Developer | Endurance Athlete | Numismatist & Philatelist
          </p>

          <h1 className="font-display text-[clamp(2rem,5.2vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-[#F2EFE9] max-w-2xl">
            Stay curious, <br />Stay disciplined, <br />Never stop growing.
          </h1>

          <p className="mt-5 sm:mt-6 text-[15px] sm:text-base md:text-lg leading-relaxed text-[#B3AFA6] max-w-xl">
            “Every day, think as you wake up, today I am fortunate to be alive, I have a precious human life, I am not going to waste it. I am going to use all my energies to develop myself, to expand my heart out to others; to achieve enlightenment for the benefit of all beings. I am going to have kind thoughts towards others, I am not going to get angry or think badly about others. I am going to benefit others as much as I can.”
― Dalai Lama
          </p>

          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <HashLink
              smooth
              to="/#projects"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#C8A25A] px-6 py-3 min-h-[44px] text-sm font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10]"
            >
              View Projects
              <ArrowDownRight size={16} />
            </HashLink>

            <HashLink
              smooth
              to="/#contact"
              className="inline-flex w-fit items-center gap-1.5 border-b border-[#343B48] pb-1 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors duration-200 whitespace-nowrap"
            >
              Get in Touch
            </HashLink>
          </div>
        </motion.div>

        {/* Right: Continuously Animated Image Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-stretch"
        >
          <div
            className="group relative w-full max-w-md lg:max-w-none aspect-[4/5] sm:aspect-[5/6] lg:aspect-auto lg:h-full lg:min-h-[460px] rounded-xl overflow-hidden border border-[#252A34] bg-[#12151B]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            {/* Cross-fading Ken Burns Image Stack */}
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={activeIndex}
                initial={{
                  opacity: 0,
                  scale: shouldReduceMotion ? 1 : 1.06,
                }}
                animate={{
                  opacity: 1,
                  scale: shouldReduceMotion ? 1 : 1,
                }}
                exit={{
                  opacity: 0,
                  scale: shouldReduceMotion ? 1 : 1.02,
                }}
                transition={{
                  opacity: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
                  scale: {
                    duration: shouldReduceMotion ? 0 : SLIDE_DURATION_MS / 1000 + 1.0,
                    ease: "easeOut",
                  },
                }}
                className="absolute inset-0"
              >
                {!currentFailed ? (
                  <img
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [activeIndex]: true }))
                    }
                    className={`h-full w-full object-cover ${currentSlide.objectPosition}`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#12151B] text-[#B3AFA6] p-8">
                    <span className="font-display text-5xl text-[#C8A25A]">SG</span>
                    <span className="mt-3 text-sm text-[#7D7A72]">
                      {currentSlide.title}
                    </span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Measured contrast scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B0D10]/92 via-[#0B0D10]/45 to-transparent"
            />

            {/* Previous / Next Controls */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F2EFE9]/20 bg-[#0B0D10]/60 text-[#F2EFE9] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:border-[#C8A25A] hover:text-[#C8A25A] transition-all duration-200 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F2EFE9]/20 bg-[#0B0D10]/60 text-[#F2EFE9] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:border-[#C8A25A] hover:text-[#C8A25A] transition-all duration-200 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
            >
              <ChevronRight size={18} />
            </button>

            {/* Bottom Caption & Progress Segments */}
            <div className="absolute bottom-3.5 left-5 right-5 z-10">
              <div className="flex items-center justify-between gap-3 text-xs text-[#F2EFE9]/95 mb-2.5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`title-${activeIndex}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-medium truncate"
                  >
                    {currentSlide.title}
                  </motion.span>
                </AnimatePresence>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`sub-${activeIndex}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-[#C8A25A] whitespace-nowrap shrink-0"
                  >
                    {currentSlide.subtitle}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Segmented Brass Progress Bar */}
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero showcase images">
                {heroSlides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  const isPast = idx < activeIndex;
                  return (
                    <button
                      key={slide.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${slide.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className="flex-1 py-2 -my-2 focus-visible:outline-none group/bar"
                    >
                      <span className="block h-[2px] w-full overflow-hidden rounded-full bg-[#F2EFE9]/25 group-hover/bar:bg-[#F2EFE9]/45 transition-colors">
                        {isActive && !isPaused && !shouldReduceMotion ? (
                          <motion.span
                            key={`progress-${activeIndex}`}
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
                            className={`block h-full w-full transition-opacity duration-300 bg-[#C8A25A] ${
                              isActive || isPast ? "opacity-100" : "opacity-0"
                            }`}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Proof Strip Below Split */}
      <div className="mt-12 sm:mt-14 pt-7 sm:pt-8 border-t border-[#252A34] grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6 lg:gap-x-8">
        {highlights.map((item, idx) => (
          <div
            key={item.value}
            className={`${
              idx > 0 ? "lg:border-l lg:border-[#252A34] lg:pl-8" : ""
            }`}
          >
            <p className="font-display text-xl sm:text-2xl font-medium text-[#F2EFE9] tabular-nums">
              {item.value}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#7D7A72]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};