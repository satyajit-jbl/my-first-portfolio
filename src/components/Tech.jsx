// import { motion } from "framer-motion";
// import {
//   BiLogoCss3,
//   BiLogoHtml5,
//   BiLogoJavascript,
//   BiLogoNodejs,
//   BiLogoTailwindCss,
// } from "react-icons/bi";
// import {
//   SiReact,
//   SiNextdotjs,
//   SiRedux,
//   SiPostman,
//   SiMysql,
//   SiPython,
//   SiTypescript,
//   SiExpress,
//   SiMongodb,
//   SiFirebase,
// } from "react-icons/si";

// const tracks = [
//   {
//     title: "Frontend Engineering",
//     description: "Responsive interfaces built for clarity, accessibility, and smooth state flow.",
//     items: [
//       { icon: SiReact, name: "React" },
//       { icon: SiNextdotjs, name: "Next.js" },
//       { icon: SiTypescript, name: "TypeScript" },
//       { icon: BiLogoJavascript, name: "JavaScript" },
//       { icon: SiRedux, name: "Redux" },
//       { icon: BiLogoTailwindCss, name: "Tailwind CSS" },
//       { icon: BiLogoHtml5, name: "HTML5" },
//       { icon: BiLogoCss3, name: "CSS3" },
//     ],
//   },
//   {
//     title: "Backend & Databases",
//     description: "Structured APIs, real-time messaging, and reliable persistence layers.",
//     items: [
//       { icon: BiLogoNodejs, name: "Node.js" },
//       { icon: SiExpress, name: "Express" },
//       { icon: SiMongodb, name: "MongoDB" },
//       { icon: SiMysql, name: "MySQL" },
//       { icon: SiPython, name: "Python" },
//     ],
//   },
//   {
//     title: "Tools & AI Workflow",
//     description: "API testing, cloud authentication, hosting, and deployment workflows.",
//     items: [
//       { icon: SiFirebase, name: "Firebase" },
//       { icon: SiPostman, name: "Postman" },
      
//     ],
//   },
// ];

// export const Tech = () => {
//   return (
//     <section
//       id="tech"
//       className="border-t border-[#252A34] bg-[#0F1217]/50"
//     >
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
//         <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
//           <div>
//             <p className="text-sm font-medium text-[#C8A25A] mb-3">
//               Technical Stack
//             </p>
//             <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-[#F2EFE9]">
//               Tools I work with.
//             </h2>
//           </div>
//           <p className="text-sm text-[#7D7A72] max-w-sm">
//             Focused on the modern JavaScript ecosystem with practical full-stack foundations.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
//           {tracks.map((track, tIdx) => (
//             <motion.div
//               key={track.title}
//               initial={{ opacity: 0, y: 14 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.2 }}
//               transition={{ duration: 0.45, delay: tIdx * 0.08 }}
//               className="rounded-xl border border-[#252A34] bg-[#12151B] p-5 sm:p-6 flex flex-col justify-between"
//             >
//               <div>
//                 <h3 className="font-display text-lg font-medium text-[#F2EFE9]">
//                   {track.title}
//                 </h3>
//                 <p className="mt-2 text-sm leading-relaxed text-[#7D7A72]">
//                   {track.description}
//                 </p>
//               </div>

//               <ul className="mt-6 pt-5 border-t border-[#252A34] grid grid-cols-2 gap-y-3 gap-x-4">
//                 {track.items.map(({ icon: Icon, name }) => (
//                   <li
//                     key={name}
//                     className="group flex items-center gap-2.5 text-sm text-[#B3AFA6] hover:text-[#F2EFE9] transition-colors"
//                   >
//                     <Icon
//                       size={17}
//                       className="text-[#C8A25A]/80 group-hover:text-[#C8A25A] transition-colors shrink-0"
//                     />
//                     <span className="truncate">{name}</span>
//                   </li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
import { motion } from "framer-motion";
import {
  BiLogoCss3,
  BiLogoHtml5,
  BiLogoJavascript,
  BiLogoNodejs,
  BiLogoTailwindCss,
} from "react-icons/bi";
import {
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiPostman,
  SiMysql,
  SiPython,
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiMongoose,
  SiJsonwebtokens,
  SiGithub,
  SiVite,
  SiNetlify,
  SiVercel,
  SiClaude,
  SiCloudinary,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const tracks = [
  {
    title: "Frontend Engineering",
    description: "Responsive interfaces built for clarity, accessibility, and smooth state flow.",
    items: [
      { icon: SiReact, name: "React" },
      { icon: SiNextdotjs, name: "Next.js" },
      { icon: SiTypescript, name: "TypeScript" },
      { icon: BiLogoJavascript, name: "JavaScript" },
      { icon: SiRedux, name: "Redux" },
      { icon: BiLogoTailwindCss, name: "Tailwind CSS" },
      { icon: BiLogoHtml5, name: "HTML5" },
      { icon: BiLogoCss3, name: "CSS3" },
    ],
  },
  {
    title: "Backend & Databases",
    description: "Structured APIs, real-time messaging, and reliable persistence layers.",
    items: [
      { icon: BiLogoNodejs, name: "Node.js" },
      { icon: SiExpress, name: "Express" },
      { icon: SiMongodb, name: "MongoDB" },
      { icon: SiMongoose, name: "Mongoose" },
      { icon: SiMysql, name: "MySQL" },
      { icon: SiFirebase, name: "Firebase" },
      { icon: SiJsonwebtokens, name: "JWT" },
      { icon: SiPython, name: "Python" },
    ],
  },
  {
    title: "Tools & AI Workflow",
    description: "API testing, cloud authentication, hosting, and deployment workflows.",
    items: [
      { icon: SiPostman, name: "Postman" },
      { icon: SiGithub, name: "GitHub" },
      { icon: VscVscode, name: "VS Code" },
      { icon: SiVite, name: "Vite" },
      { icon: SiNetlify, name: "Netlify" },
      { icon: SiVercel, name: "Vercel" },
      { icon: SiClaude, name: "Claude" },
      { icon: SiCloudinary, name: "Cloudinary" },
    ],
  },
];

export const Tech = () => {
  return (
    <section
      id="tech"
      className="border-t border-[#252A34] bg-[#0F1217]/50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-sm font-medium text-[#C8A25A] mb-3">
              Technical Stack
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-[#F2EFE9]">
              Tools I work with.
            </h2>
          </div>
          <p className="text-sm text-[#7D7A72] max-w-sm">
            Focused on the modern JavaScript ecosystem with practical full-stack foundations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {tracks.map((track, tIdx) => (
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: tIdx * 0.08 }}
              className="rounded-xl border border-[#252A34] bg-[#12151B] p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-lg font-medium text-[#F2EFE9]">
                  {track.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#7D7A72]">
                  {track.description}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-[#252A34] grid grid-cols-2 gap-y-3 gap-x-4">
                {track.items.map(({ icon: Icon, name }) => (
                  <li
                    key={name}
                    className="group flex items-center gap-2.5 text-sm text-[#B3AFA6] hover:text-[#F2EFE9] transition-colors"
                  >
                    <Icon
                      size={17}
                      className="text-[#C8A25A]/80 group-hover:text-[#C8A25A] transition-colors shrink-0"
                    />
                    <span className="truncate">{name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
