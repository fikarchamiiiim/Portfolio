import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "../constants";

const CATEGORIES = ["ALL", "AI & Vision", "Full-Stack & IoT", "Defense & Systems"] as const;

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("ALL");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === "ALL"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 4);

  return (
    <section id="works" className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-[1280px] mx-auto">
        {/* Clean Editorial Header Row with Inline Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCD8CE] mb-12 sm:mb-16">
          <div>
            <span className="font-micro text-[10px] text-[#C4552D] block mb-2">
              01 — PORTFOLIO INDEX
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="font-display-editorial text-[#16325B] text-6xl sm:text-8xl lg:text-[108px]"
            >
              SELECTED WORKS
            </motion.h2>
          </div>

          <div className="flex flex-col lg:items-end gap-4">
            <p className="font-micro text-[10px] sm:text-[11px] leading-[1.7] text-[#555B66] max-w-[320px] lg:text-right">
              WITH OVER 6 YEARS OF ENGINEERING EXPERIENCE, BUILDING MISSION-CRITICAL AI, IOT, AND FULL-STACK SYSTEMS.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`font-micro text-[10px] px-3.5 py-1.5 rounded-full border transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#16325B] text-white border-[#16325B]"
                      : "bg-transparent text-[#16181D] border-[#DCD8CE] hover:border-[#16325B]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2-Column Staggered Editorial Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14 sm:gap-y-20">
          {visibleProjects.map((project, idx) => (
            <div
              key={project.id}
              className={idx % 2 === 1 ? "md:mt-14" : ""}
            >
              <ProjectCard
                project={project}
                index={idx + 1}
                aspectClass={idx % 2 === 1 ? "aspect-[4/3.6]" : "aspect-[4/3]"}
                onSelect={setSelectedProject}
              />
            </div>
          ))}
        </div>

        {/* Expand / Collapse Trigger */}
        {filteredProjects.length > 4 && (
          <div className="mt-14 sm:mt-16 flex justify-center">
            <button
              type="button"
              id="works-view-all-btn"
              onClick={() => setShowAll((prev) => !prev)}
              className="pill-outline cursor-pointer"
            >
              <span>
                {showAll
                  ? "SHOW FEWER WORKS"
                  : `VIEW ALL PROJECTS (${filteredProjects.length})`}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Editorial Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#16181D]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border border-[#DCD8CE] rounded-[6px] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FAF9F6]/90 border border-[#DCD8CE] flex items-center justify-center text-[#16181D] hover:bg-[#16325B] hover:text-white hover:border-[#16325B] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/9] w-full bg-[#F0EDE6] overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="font-micro text-[10px] px-3 py-1 bg-[#F0EDE6] text-[#16325B] rounded-full">
                    {selectedProject.category}
                  </span>
                  <span className="font-micro text-[10px] text-[#555B66]">
                    YEAR · {selectedProject.year}
                  </span>
                </div>

                <h3 className="font-display-editorial text-4xl sm:text-5xl text-[#16325B] mb-4">
                  {selectedProject.title}
                </h3>

                <p className="text-sm sm:text-base text-[#3A3F47] leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <div className="mb-7">
                  <h4 className="font-micro text-[10px] text-[#555B66] mb-3">
                    KEY ENGINEERING HIGHLIGHTS
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#16181D]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C4552D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pb-6 border-b border-[#DCD8CE]">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-micro text-[10px] px-3 py-1.5 border border-[#DCD8CE] text-[#16181D] rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="pill-outline"
                  >
                    <span>DISCUSS SIMILAR PROJECT</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-micro text-[11px] text-[#16325B] hover:text-[#C4552D] hover:underline inline-flex items-center gap-1"
                  >
                    <span>GITHUB PROFILE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  aspectClass,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  aspectClass: string;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      onClick={() => onSelect(project)}
      className="group cursor-pointer"
    >
      <div
        className={`relative w-full ${aspectClass} bg-[#F0EDE6] overflow-hidden mb-4 rounded-[4px]`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-[#16325B]/0 group-hover:bg-[#16325B]/10 transition-colors duration-300" />
        <span className="absolute top-3.5 left-3.5 font-micro text-[10px] px-2.5 py-1 bg-[#FAF9F6]/90 text-[#16181D] rounded-[2px]">
          0{index} · {project.category}
        </span>
      </div>

      <div className="flex items-start justify-between gap-4 border-t border-[#DCD8CE]/80 pt-3.5">
        <div>
          <h3 className="font-display-editorial text-2xl sm:text-[32px] text-[#16181D] group-hover:text-[#16325B] transition-colors inline-flex items-baseline gap-2">
            <span>{project.shortTitle}</span>
            <sup className="font-micro text-[9px] text-[#555B66] font-normal">
              {project.year}
            </sup>
          </h3>
          <p className="text-xs sm:text-sm text-[#555B66] mt-1.5 line-clamp-2 max-w-md">
            {project.description}
          </p>
        </div>

        <span className="shrink-0 mt-1 w-9 h-9 rounded-full border border-[#DCD8CE] group-hover:border-[#16325B] group-hover:bg-[#16325B] group-hover:text-white flex items-center justify-center text-[#16181D] transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </motion.article>
  );
}
