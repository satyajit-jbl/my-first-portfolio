import { useState } from "react";
import { motion } from "framer-motion";
import image from "../../assets/profilePic2.jpg";

export const About = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="border-t border-[#252A34] bg-[#0F1217]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <div className="overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] aspect-[4/5] w-full max-w-[300px] sm:max-w-sm lg:max-w-none">
              {!imgError ? (
                <img
                  src={image}
                  alt="Satyajit Ghosh"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-4xl text-[#C8A25A]">
                  SG
                </div>
              )}
            </div>
          </motion.div>

          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-sm font-medium text-[#C8A25A] mb-3">
              About Me
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-[#F2EFE9] max-w-xl">
              From analytical finance to crafting interactive web experiences.
            </h2>

            <div className="mt-7 space-y-5 text-[15px] md:text-base leading-[1.7] text-[#B3AFA6] max-w-[65ch]">
              <p>
                I am a MERN stack developer grounded in Mathematics and an MBA in Finance. My career began in banking, where over 15 years I built deep expertise in financial analysis, risk management, customer relationship strategy, and operational leadership before transitioning into software engineering.
              </p>
              <p>
                Today I build responsive, scalable web applications using React and Tailwind CSS on the frontend paired with Node.js, Express, and MongoDB on the backend. I enjoy turning complex workflows into calm, intuitive interfaces that feel effortless to use.
              </p>
              <p>
                Outside of code, I am a dedicated numismatist and philatelist, a marathon runner, a planted aquarium enthusiast, and an amateur photographer drawn to culture, nature, and heritage. That blend of discipline and curiosity shapes everything I build.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
