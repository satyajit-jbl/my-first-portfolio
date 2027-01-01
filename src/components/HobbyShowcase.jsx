import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import numismaticsImg from "../assets/numismatics.jpg";
import philatelyImg from "../assets/philately.jpg";
import runImg from "../assets/run.jpg";
import photographyImg from "../assets/photography.jpg";
// import plantedtankImg from "../assets/plantedtank.jpg";

const pursuits = [
  {
    title: "Numismatics",
    subtitle: "Coins · Banknotes · Exhibitions",
    description:
      "Preserving history across the Bengal Sultanate, Tripura, Assam, British India, and rare commemorative issues.",
    image: numismaticsImg,
    link: "/numismatics",
    span: "sm:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[260px] sm:min-h-[300px] lg:min-h-[420px]",
  },
  {
    title: "Mountaineering",
    subtitle: "Everest Base Camp · Peaks",
    description:
      "Trekking across the Khumbu Valley, glacial ridges, and high Himalayan passes.",
    image:
      "https://i.ibb.co.com/v60x5Lnq/529672306-10238698352817996-4795023224238807778-n.jpg",
    link: "/mountaineering",
    span: "min-h-[220px] sm:min-h-[210px]",
  },
  {
    title: "Philately",
    subtitle: "Stamps · First Day Covers",
    description: "Exploring postal history and commemorative editions from across the globe.",
    image: philatelyImg,
    link: "/philately",
    span: "min-h-[220px] sm:min-h-[210px]",
  },
  {
    title: "Marathon Running",
    subtitle: "Races · Strava · Gear",
    description: "Long-distance training logs, upcoming running events, and race milestones.",
    image: runImg,
    link: "/marathon",
    span: "min-h-[220px] sm:min-h-[210px]",
  },
  {
    title: "Photography",
    subtitle: "Nature · Culture · Portraits",
    description: "Capturing light, heritage, landscapes, and quiet everyday moments.",
    image: photographyImg,
    link: "/photography",
    span: "sm:col-span-2 lg:col-span-2 min-h-[240px] sm:min-h-[230px]",
  },
  // {
  //   title: "Planted Tanks",
  //   subtitle: "Aquascaping · Ecosystems",
  //   description: "Living underwater landscapes built with patience and balance.",
  //   image: plantedtankImg,
  //   link: "/planted-tank",
  //   span: "sm:col-span-2 lg:col-span-1 min-h-[220px] sm:min-h-[230px]",
  // },
];

export const HobbyShowcase = () => {
  return (
    <section
      id="hobbies"
      className="border-t border-[#252A34] bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-sm font-medium text-[#C8A25A] mb-3">
              Beyond Code
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-[#F2EFE9]">
              Collections, endurance & craft.
            </h2>
          </div>

          <Link
            to="/hobby"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C8A25A] hover:text-[#D9B66F] transition-colors whitespace-nowrap shrink-0"
          >
            View All Hobbies
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {pursuits.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={item.span}
            >
              <Link
                to={item.link}
                className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] hover:border-[#C8A25A]/70 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/95 via-[#0B0D10]/55 to-[#0B0D10]/15"
                />

                <div className="relative z-10 p-6 flex flex-col gap-1.5">
                  <p className="text-xs text-[#C8A25A]">{item.subtitle}</p>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl md:text-2xl font-medium text-[#F2EFE9]">
                      {item.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="text-[#F2EFE9]/70 group-hover:text-[#C8A25A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    />
                  </div>
                  <p className="text-sm text-[#B3AFA6] line-clamp-2 max-w-md">
                    {item.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
