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
        {/* <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"> */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-start">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            // className="lg:col-span-4 flex justify-center lg:justify-start"
            className="md:col-span-4 flex justify-center md:justify-start"
          >
            {/* <div className="overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] aspect-[4/5] w-full max-w-[300px] sm:max-w-sm lg:max-w-none"> */}
            <div className="overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] aspect-[4/5] w-full max-w-[260px] sm:max-w-[300px] md:max-w-none">
            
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
            // className="lg:col-span-8"
            className="md:col-span-8 min-w-0 w-full"
          >
            <p className="text-sm font-medium text-[#C8A25A] mb-3">
              About Me
            </p>
            {/* <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-[#F2EFE9] max-w-xl">
              From analytical finance to crafting interactive web experiences.
            </h2> */}

            {/* <div className="mt-7 space-y-3 text-[15px] md:text-base leading-[1.7] text-[#B3AFA6] max-w-[65ch]"> */}
              <div className="mt-5 sm:mt-6 lg:mt-7 space-y-3 text-sm sm:text-[15px] lg:text-base leading-relaxed lg:leading-[1.7] text-[#B3AFA6] w-full">
              <p>
                An academic background in Mathematics and Finance (MBA) has shaped my analytical mindset and problem-solving approach. With over 15 years in banking, I have developed expertise in financial services, risk management, foreign trade, and operational leadership.
              </p>
              <p>
                Beyond banking, I am a MERN Stack Developer, building modern, responsive, and scalable web applications with React, Node.js, Express, and MongoDB.
              </p>
              <p>
                I am also an Endurance Athlete, passionate about running and cycling. Recently, I completed my first 100 KM ultramarathon, a milestone that reflects my commitment to endurance, discipline, and pushing personal limits.
              </p>
              <p>
                A lifelong Numismatist and Philatelist, I have spent over 20 years collecting historical banknotes, coins, stamps, and old documents—preserving fragments of history and heritage.
              </p>
              <p>
                Driven by curiosity, guided by discipline, and inspired by the pursuit of lifelong learning.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
