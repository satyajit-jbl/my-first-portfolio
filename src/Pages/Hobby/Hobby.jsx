import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import philately from "../../assets/philately.jpg";
import numismatics from "../../assets/numismatics.jpg";
import plantedtank from "../../assets/plantedtank.jpg";
import run from "../../assets/run.jpg";
import photography from "../../assets/photography.jpg";

const hobbies = [
  {
    title: "Numismatics",
    subtitle: "Coins · Banknotes · Exhibitions",
    description:
      "Passionate about historical coins and banknotes—each piece preserves a story of artistry, empire, and heritage.",
    image: numismatics,
    link: "/numismatics",
  },
  {
    title: "Philately",
    subtitle: "Stamps · First Day Covers",
    description:
      "Exploring the world through rare stamps, first day covers, and postal exhibitions from across the globe.",
    image: philately,
    link: "/philately",
  },
  {
    title: "Marathon Running",
    subtitle: "Events · Strava · Gear",
    description:
      "Chasing goals, endurance, and discipline through long-distance road running and personal milestones.",
    image: run,
    link: "/marathon",
  },
  {
    title: "Photography",
    subtitle: "Nature · Culture · Portraits",
    description:
      "Capturing landscapes, festivals, heritage crafts, and quiet human moments through the lens.",
    image: photography,
    link: "/photography",
  },
  {
    title: "Planted Tank",
    subtitle: "Aquascaping · Ecosystems",
    description:
      "Creating lush underwater ecosystems that bring together natural balance, design, and patience.",
    image: plantedtank,
    link: "/planted-tank",
  },
  {
    title: "Mountaineering",
    subtitle: "Everest Base Camp · High Altitude",
    description:
      "High-altitude trekking through Himalayan valleys, glacial moraines, and prayer-flag ridges—documented along the trail.",
    image:
      "https://i.ibb.co.com/v60x5Lnq/529672306-10238698352817996-4795023224238807778-n.jpg",
    link: "/mountaineering",
  },
];

export const Hobby = () => {
  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F2EFE9] pt-24 sm:pt-28 pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <p className="text-sm font-medium text-[#C8A25A] mb-3">
            Personal Pursuits
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#F2EFE9]">
            My hobbies & collections.
          </h1>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#B3AFA6]">
            Beyond software engineering, I explore pursuits that reward patience, curiosity, and attention to detail.
          </p>
        </motion.div>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <Link
                to={hobby.link}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] hover:border-[#C8A25A]/70 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171B22]">
                  <img
                    src={hobby.image}
                    alt={hobby.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-[#C8A25A]">{hobby.subtitle}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <h2 className="font-display text-2xl font-medium text-[#F2EFE9]">
                      {hobby.title}
                    </h2>
                    <ArrowUpRight
                      size={17}
                      className="text-[#7D7A72] group-hover:text-[#C8A25A] transition-colors shrink-0"
                    />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B3AFA6]">
                    {hobby.description}
                  </p>
                  <span className="mt-auto pt-5 text-xs font-semibold text-[#C8A25A] group-hover:text-[#D9B66F] transition-colors">
                    Explore collection
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </section>
      </div>
    </div>
  );
};
