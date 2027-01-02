import { motion } from "framer-motion";

const educationData = [
  {
    degree: "Master of Business Administration (MBA)",
    field: "Finance",
    institution: "USTC",
    year: "2012",
  },
  {
    degree: "Bachelor of Science (B.Sc)",
    field: "Mathematics",
    institution: "National University",
    year: "2007",
  },
];

export const EducationalQualification = () => {
  return (
    <section
      id="education"
      className="border-t border-[#252A34] bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#C8A25A] mb-3">
              Education
            </p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#F2EFE9]">
              Academic foundation.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#7D7A72] max-w-xs">
              Analytical training in mathematics and corporate finance that informs how I structure software systems.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#252A34] border-y border-[#252A34]">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="py-7 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
              >
                <div>
                  <h3 className="font-display text-xl font-medium text-[#F2EFE9]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[#B3AFA6]">
                    {edu.field}
                    <span className="mx-2 text-[#7D7A72]" aria-hidden="true">·</span>
                    {/* <span className="text-[#7D7A72]">{edu.institution}</span> */}
                  </p>
                </div>
                <span className="font-mono text-sm tabular-nums text-[#C8A25A] shrink-0">
                  {edu.year}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
