import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const sections = [
  {
    title: "Numismatics Honors",
    description: "Awards and appreciations recognizing coin and banknote exhibitions.",
    to: "/numismatics/awards",
  },
  {
    title: "Philately Recognition",
    description: "Milestones and exhibitions from postal history and stamp collecting.",
    to: "/philately/awards",
  },
  {
    title: "Marathon Milestones",
    description: "Finish medals, race certificates, and personal endurance records.",
    to: "/marathon/RunAwards",
  },
];

export default function Achievements() {
  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F2EFE9] pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <p className="text-sm font-medium text-[#C8A25A] mb-3">Recognition</p>
        <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-[#F2EFE9]">
          Achievements & awards.
        </h1>
        <p className="mt-4 text-base text-[#B3AFA6] max-w-2xl leading-relaxed">
          Browse honors and recognitions across numismatics, philately, and long-distance running.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {sections.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="group rounded-xl border border-[#252A34] bg-[#12151B] p-6 hover:border-[#C8A25A]/70 transition-colors flex flex-col justify-between"
            >
              <div>
                <h2 className="font-display text-xl font-medium text-[#F2EFE9]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[#B3AFA6] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A25A]">
                View awards
                <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
