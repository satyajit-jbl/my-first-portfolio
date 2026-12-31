import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const Modal = ({ isOpen, onClose, project }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [project]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  const images = project.images || [project.image];

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto modal-scrollbar rounded-xl border border-[#252A34] bg-[#12151B] text-[#F2EFE9] shadow-2xl"
            initial={{ scale: 0.96, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#252A34] bg-[#12151B]/95 backdrop-blur-sm px-6 py-4">
              <div>
                <p className="text-xs text-[#C8A25A]">
                  {project.Technologies.join(" · ")}
                </p>
                <h2 id="project-modal-title" className="font-display text-2xl font-medium text-[#F2EFE9]">
                  {project.projectsName}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#252A34] text-[#B3AFA6] hover:border-[#C8A25A] hover:text-[#F2EFE9] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Carousel */}
              <div className="relative overflow-hidden rounded-lg border border-[#252A34] bg-[#0B0D10]">
                <img
                  src={images[currentIndex]}
                  alt={`${project.projectsName} preview ${currentIndex + 1}`}
                  referrerPolicy="no-referrer"
                  className="h-64 sm:h-80 w-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      aria-label="Previous image"
                      className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#252A34] bg-[#0B0D10]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="Next image"
                      className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#252A34] bg-[#0B0D10]/80 text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                    >
                      <ChevronRight size={18} />
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-[#0B0D10]/70 px-2.5 py-1">
                      {images.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`View image ${idx + 1}`}
                          onClick={() => setCurrentIndex(idx)}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === currentIndex ? "w-5 bg-[#C8A25A]" : "w-1.5 bg-[#7D7A72]"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#B3AFA6]">
                {project.longDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#252A34]">
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-[#C8A25A] mb-1.5">
                    Key Challenges
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B3AFA6]">
                    {project.challenges}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-[#C8A25A] mb-1.5">
                    Users & Beneficiaries
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B3AFA6]">
                    {project.users}
                  </p>
                </div>
              </div>

              {project.futurePlan && (
                <div className="pt-4 border-t border-[#252A34]">
                  <h3 className="text-xs font-semibold tracking-wide text-[#C8A25A] mb-1.5">
                    Planned Next Steps
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B3AFA6]">
                    {project.futurePlan}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#252A34]">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#C8A25A] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors"
                >
                  Visit Live Site
                  <ArrowUpRight size={15} />
                </a>
                {project.githubClient && (
                  <a
                    href={project.githubClient}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#252A34] bg-[#171B22] px-4 py-2.5 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                  >
                    Client Repo
                  </a>
                )}
                {project.githubServer && project.githubServer !== project.githubClient && (
                  <a
                    href={project.githubServer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#252A34] bg-[#171B22] px-4 py-2.5 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                  >
                    Server Repo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
