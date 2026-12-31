import { useState } from "react";
import { motion } from "framer-motion";
import { HashLink } from "react-router-hash-link";
import { ArrowDownRight } from "lucide-react";

const highlights = [
  { value: "15+ Years", label: "Banking & Finance Background" },
  { value: "MERN Stack", label: "React · Node.js · MongoDB" },
  { value: "4 Shipped", label: "Full-Stack Web Applications" },
  { value: "5 Pursuits", label: "Coins · Stamps · Runs · Lens · Tanks" },
];

export const Hero = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24"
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
            Full-Stack Developer · Former Banker · Collector
          </p>

          <h1 className="font-display text-[clamp(2rem,5.2vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-[#F2EFE9] max-w-xl">
            Building thoughtful software, preserving timeless stories.
          </h1>

          <p className="mt-5 sm:mt-6 text-[15px] sm:text-base md:text-lg leading-relaxed text-[#B3AFA6] max-w-xl">
            I’m Satyajit Ghosh—a MERN stack engineer with a foundation in Mathematics, an MBA in Finance, and 15 years in banking. Away from the keyboard, I collect rare coins and stamps, run marathons, shoot documentary photography, and craft planted aquariums.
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

        {/* Right: Framed Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-stretch"
        >
          <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] sm:aspect-[5/6] lg:aspect-auto lg:h-full lg:min-h-[460px] rounded-xl overflow-hidden border border-[#252A34] bg-[#12151B]">
            {!imgError ? (
              <>
                <img
                  src="/profilePic.jpg"
                  alt="Satyajit Ghosh portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0D10]/85 via-[#0B0D10]/30 to-transparent"
                />
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#12151B] text-[#B3AFA6] p-8">
                <span className="font-display text-5xl text-[#C8A25A]">SG</span>
                <span className="mt-3 text-sm text-[#7D7A72]">Satyajit Ghosh</span>
              </div>
            )}

            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#F2EFE9]/90">
              <span className="font-medium">Satyajit Ghosh</span>
              <span className="text-[#C8A25A]">Bangladesh</span>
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
