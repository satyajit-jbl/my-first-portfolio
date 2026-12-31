import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Modal from "./Modal";

const ProjectCard = ({ project, index = 0 }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: index * 0.06 }}
        className="group flex flex-col overflow-hidden rounded-xl border border-[#252A34] bg-[#12151B] hover:border-[#343B48] transition-colors duration-200"
      >
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          aria-label={`View details for ${project.projectsName}`}
          className="relative aspect-[16/10] w-full overflow-hidden bg-[#171B22] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
        >
          <img
            src={project.image}
            alt={project.projectsName}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#12151B]/60 to-transparent"
          />
        </button>

        <div className="flex flex-1 flex-col p-6">
          {/* Unboxed dot-separated stack metadata */}
          <p className="text-xs text-[#7D7A72] truncate">
            {project.Technologies.slice(0, 4).join(" · ")}
          </p>

          <h3 className="mt-2 font-display text-2xl font-medium text-[#F2EFE9]">
            {project.projectsName}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#B3AFA6] line-clamp-2">
            {project.Description}
          </p>

          <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-[#252A34] mt-6">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="rounded-md bg-[#C8A25A] px-4 py-2 text-xs font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
            >
              View Details
            </button>

            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2EFE9] hover:text-[#C8A25A] transition-colors whitespace-nowrap"
            >
              Live Site
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </motion.article>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={project}
      />
    </>
  );
};

export default ProjectCard;
