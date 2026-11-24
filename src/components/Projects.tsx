import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "../constants";

const CATEGORIES = ["ALL", "AI & Vision", "Full-Stack & IoT", "Defense & Systems"] as const;

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("ALL");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featured = PORTFOLIO_DATA.projects.slice(0, 3);
  const filteredProjects =
    activeCategory === "ALL"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="works" className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-[1280px] mx-auto">
        {/* Asymmetric Featured Editorial Grid (matches Dribbble reference) */}
        {!showAll ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-7 items-start">
            {/* Column 1: Giant WORKS heading + compact project card + VIEW ALL pill */}
            <div className="md:col-span-4 flex flex-col">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55 }}
                className="font-display-editorial text-[#0E6642] text-7xl sm:text-8xl lg:text-[118px] mb-10 sm:mb-12"
              >
                WORKS
              </motion.h2>

              <ProjectCard
                project={featured[0]}
                aspectClass="aspect-[4/3]"
                onSelect={setSelectedProject}
              />

              <div className="mt-10 sm:mt-14">
                <button
                  type="button"
                  id="works-view-all-btn"
                  onClick={() => setShowAll(true)}
                  className="pill-outline cursor-pointer"
                >
                  <span>VIEW ALL ({PORTFOLIO_DATA.projects.length})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Column 2: Tall center hero project card */}
            <div className="md:col-span-4 md:pt-4">
              <ProjectCard
                project={featured[1]}
                aspectClass="aspect-[3/4]"
                onSelect={setSelectedProject}
              />
            </div>

            {/* Column 3: Experience blurb on top + offset-lower tall project card */}
            <div className="md:col-span-4 flex flex-col">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className="font-micro text-[11px] leading-[1.7] text-[#151816] max-w-[270px] mb-10 md:mb-16 md:pt-2"
              >
                WITH OVER 6 YEARS OF ENGINEERING EXPERIENCE, ZULFIKAR HAS BUILT
                MISSION-CRITICAL AI, IOT, AND FULL-STACK SYSTEMS.
              </motion.p>

              <ProjectCard
                project={featured[2]}
                aspectClass="aspect-[3/4]"
                onSelect={setSelectedProject}
              />
            </div>
          </div>
        ) : (
          /* Expanded All-Projects View with Category Filters */
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="font-display-editorial text-[#0E6642] text-7xl sm:text-8xl lg:text-[112px]">
                  ALL WORKS
                </h2>
                <p className="font-micro text-[11px] text-[#4C524E] mt-3">
                  SELECTED FULL-STACK, COMPUTER VISION, IOT &amp; DEFENSE SYSTEMS
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`font-micro text-[10px] px-4 py-2 rounded-full border transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? "bg-[#0E6642] text-white border-[#0E6642]"
                        : "bg-white text-[#151816] border-[#D9D6CA] hover:border-[#0E6642]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("ALL");
                    setShowAll(false);
                  }}
                  className="font-micro text-[10px] px-4 py-2 rounded-full border border-[#151816] text-[#151816] hover:bg-[#151816] hover:text-white transition-colors cursor-pointer"
                >
                  COLLAPSE
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {filteredProjects.map((project, idx) => (
                <div key={project.id}>
                  <ProjectCard
                    project={project}
                    aspectClass={idx % 3 === 1 ? "aspect-[4/4.6]" : "aspect-[4/3.4]"}
                    onSelect={setSelectedProject}
                  />
                </div>
              ))}
            </div>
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
            className="fixed inset-0 z-50 bg-[#151816]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#D9D6CA] rounded-[4px] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 border border-[#D9D6CA] flex items-center justify-center text-[#151816] hover:bg-[#0E6642] hover:text-white hover:border-[#0E6642] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/9] w-full bg-[#ECEAE1] overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="font-micro text-[10px] px-3 py-1 bg-[#ECEAE1] text-[#0E6642] rounded-full">
                    {selectedProject.category}
                  </span>
                  <span className="font-micro text-[10px] text-[#4C524E]">
                    YEAR · {selectedProject.year}
                  </span>
                </div>

                <h3 className="font-display-editorial text-3xl sm:text-5xl text-[#0E6642] mb-4">
                  {selectedProject.title}
                </h3>

                <p className="text-sm sm:text-base text-[#353A37] leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <div className="mb-7">
                  <h4 className="font-micro text-[10px] text-[#4C524E] mb-3">
                    KEY ENGINEERING HIGHLIGHTS
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#151816]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0E6642] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pb-6 border-b border-[#ECEAE1]">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-micro text-[10px] px-3 py-1.5 border border-[#D9D6CA] text-[#151816] rounded-full"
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
                    className="font-micro text-[11px] text-[#0E6642] hover:underline inline-flex items-center gap-1"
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
  aspectClass,
  onSelect,
}: {
  project: ProjectItem;
  aspectClass: string;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
      onClick={() => onSelect(project)}
      className="group cursor-pointer"
    >
      <div
        className={`relative w-full ${aspectClass} bg-[#ECEAE1] overflow-hidden mb-3.5`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-[#0E6642]/0 group-hover:bg-[#0E6642]/10 transition-colors duration-300" />
      </div>

      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display-editorial text-xl sm:text-2xl text-[#151816] group-hover:text-[#0E6642] transition-colors inline-flex items-baseline gap-1.5">
            <span>{project.shortTitle}</span>
            <sup className="font-micro text-[9px] text-[#4C524E] font-normal">
              {project.year}
            </sup>
          </h3>
          <div className="mt-1 flex items-center gap-1 font-micro text-[10px] text-[#4C524E] group-hover:text-[#0E6642] transition-colors">
            <span>VIEW PROJECT</span>
            <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
