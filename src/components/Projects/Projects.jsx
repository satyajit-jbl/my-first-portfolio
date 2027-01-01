import ProjectCard from "./ProjectCard";
import { projectsData } from "./projectsData";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="border-t border-[#252A34] bg-[#0B0D10]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-sm font-medium text-[#C8A25A] mb-3">
              Selected Work
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-[#F2EFE9]">
              Projects I’ve built.
            </h2>
          </div>
          <p className="text-sm text-[#7D7A72] max-w-sm">
            Full-stack web applications covering marketplaces, reviews, adoption workflows, and real-time messaging.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.projectsName} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
