import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import plantedtankImg from "../../assets/plantedtank.jpg";

const pillars = [
  {
    title: "Aquascaping",
    description:
      "Composing hardscape stones, driftwood, and layered plant depth to create balanced natural layouts.",
  },
  {
    title: "Rare Plants",
    description:
      "Cultivating healthy stems, mosses, and carpeting species with steady lighting and nutrients.",
  },
  {
    title: "Aquatic Fauna",
    description:
      "Maintaining calm, thriving habitats for schooling fish, shrimp, and algae-eating companions.",
  },
];

export const PlantedTank = () => {
  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F2EFE9] pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Hero Banner */}
        <section className="relative h-72 md:h-96 overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B]">
          <img
            src={plantedtankImg}
            alt="Planted aquarium ecosystem"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-[#0B0D10]/45 to-transparent"
          />
          <div className="absolute bottom-8 left-8 right-8">
            <p className="text-xs font-medium text-[#C8A25A] mb-2">Living Craft</p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-4xl md:text-5xl font-medium text-[#F2EFE9]"
            >
              Planted Tank
            </motion.h1>
          </div>
        </section>

        {/* Description */}
        <section className="max-w-2xl py-12">
          <p className="text-base leading-relaxed text-[#B3AFA6]">
            Planted aquariums are living art pieces that blend design, biology, and patience. Every tank is a quiet underwater ecosystem cultivated to thrive in balance.
          </p>
        </section>

        {/* Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-14">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-xl border border-[#252A34] bg-[#12151B] p-6"
            >
              <h2 className="font-display text-xl font-medium text-[#C8A25A] mb-2">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#B3AFA6]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </section>

        <Link
          to="/hobby"
          className="inline-flex items-center gap-2 rounded-md border border-[#252A34] bg-[#12151B] px-5 py-2.5 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
        >
          <ArrowLeft size={15} />
          Back to Hobbies
        </Link>
      </div>
    </div>
  );
};
