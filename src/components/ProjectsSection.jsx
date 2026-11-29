import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  X,
  Layers,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';

const FILTERS = ['ALL', 'COMMERCE', 'WEB SYSTEMS', 'HOSPITALITY'];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <section
      id="work"
      className="relative z-10 border-b border-[#DDE3E2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Index Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#DDE3E2] pb-5">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#00BCD4]" />
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#101214] uppercase">
              03 // SELECTED WORK & LIVE DEPLOYMENTS
            </span>
          </div>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-[#929A9C] uppercase transition-colors hover:text-[#00BCD4]"
          >
            <span>GITHUB // PISETH-007</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Heading + Category Filter Bar */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-5xl leading-[0.9] font-extrabold tracking-[-0.025em] text-[#101214] uppercase sm:text-6xl md:text-7xl">
              SELECTED WEB PROJECTS.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`font-mono-tech border px-4 py-2 text-[11px] tracking-[0.18em] uppercase transition-colors duration-200 ${
                    active
                      ? 'border-[#101214] bg-[#101214] text-[#F4F6F5]'
                      : 'border-[#DDE3E2] bg-white/60 text-[#929A9C] hover:border-[#00BCD4] hover:text-[#101214]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Large Editorial Project Showcases */}
        <div className="space-y-20 md:space-y-28">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="group grid grid-cols-1 items-center gap-8 border-t border-[#DDE3E2] pt-10 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Large Visual Preview Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      data-cursor="project"
                      onClick={() => setSelectedProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      className="tech-corner relative cursor-pointer overflow-hidden border border-[#DDE3E2] bg-[#111416] p-2 transition-colors duration-300 group-hover:border-[#00BCD4] sm:p-3"
                    >
                      <div className="overflow-hidden">
                        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                          <ProjectArtwork
                            type={project.blueprintType}
                            project={project}
                          />
                        </div>
                      </div>

                      {/* Subtle Hover Architecture Reveal Strip */}
                      <div className="mt-2.5 flex items-center justify-between border-t border-white/10 px-2 pt-2 text-[#F4F6F5]">
                        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-white/65 uppercase transition-colors group-hover:text-[#00BCD4]">
                          CLICK TO INSPECT SYSTEM ARCHITECTURE
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-white/65 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00BCD4]" />
                      </div>
                    </div>
                  </div>

                  {/* Editorial Project Details Column */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#00BCD4] uppercase">
                          {project.index} // {project.category}
                        </span>

                        {project.demo ? (
                          <span className="font-mono-tech inline-flex items-center gap-1.5 border border-[#00BCD4]/40 bg-[#00BCD4]/10 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-[#101214] uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#00BCD4]" />
                            LIVE PRODUCTION
                          </span>
                        ) : (
                          <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#929A9C]">
                            {project.year}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display mt-3 flex items-start justify-between gap-3 text-4xl leading-[0.94] font-extrabold tracking-tight text-[#101214] uppercase sm:text-5xl">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left transition-colors group-hover:text-[#00BCD4]"
                        >
                          {project.title}
                        </button>
                        <ArrowUpRight className="mt-1 h-7 w-7 shrink-0 text-[#929A9C] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#00BCD4]" />
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-[#101214]/80 sm:text-base">
                        {project.description}
                      </p>

                      {/* Key Metrics */}
                      <div className="mt-6 grid grid-cols-3 gap-2 border-y border-[#DDE3E2] py-4">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <div className="font-mono-tech text-[9px] tracking-[0.15em] text-[#929A9C] uppercase">
                              {metric.label}
                            </div>
                            <div className="mt-1 text-xs font-semibold text-[#101214]">
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech border border-[#DDE3E2] bg-white/70 px-2.5 py-1 text-[10px] tracking-[0.12em] text-[#101214] uppercase"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Direct Action Links: Live Demo (if deployed), GitHub Repo(s), & Case Study */}
                    <div className="mt-7 flex flex-wrap items-center gap-2.5">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono-tech inline-flex items-center gap-2 border border-[#101214] bg-[#101214] px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#F4F6F5] uppercase transition-colors hover:border-[#00BCD4] hover:bg-[#00BCD4] hover:text-[#101214]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>LIVE DEMO</span>
                        </a>
                      )}

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className={`font-mono-tech inline-flex items-center gap-2 border px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors ${
                          project.demo
                            ? 'border-[#DDE3E2] bg-white/80 text-[#101214] hover:border-[#00BCD4] hover:text-[#00BCD4]'
                            : 'border-[#101214] bg-[#101214] text-[#F4F6F5] hover:border-[#00BCD4] hover:bg-[#00BCD4] hover:text-[#101214]'
                        }`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GITHUB</span>
                      </a>

                      {project.secondaryGithub && (
                        <a
                          href={project.secondaryGithub}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono-tech inline-flex items-center gap-2 border border-[#DDE3E2] bg-white/80 px-3.5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#101214] uppercase transition-colors hover:border-[#00BCD4] hover:text-[#00BCD4]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>{project.secondaryGithubLabel}</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="font-mono-tech inline-flex items-center gap-1.5 border border-[#DDE3E2] bg-transparent px-3.5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#929A9C] uppercase transition-colors hover:border-[#101214] hover:text-[#101214]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>SPEC</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Case Study & Architecture Inspection Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101214]/80 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#DDE3E2] bg-[#F4F6F5] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#DDE3E2] pb-4">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-[#00BCD4]" />
                  <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#101214] uppercase">
                    {selectedProject.id} // SYSTEM ARCHITECTURE
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="flex h-9 w-9 items-center justify-center border border-[#DDE3E2] bg-white text-[#101214] transition-colors hover:border-[#00BCD4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <ProjectArtwork
                  type={selectedProject.blueprintType}
                  project={selectedProject}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="md:col-span-8">
                  <h3 className="font-display text-3xl font-extrabold text-[#101214] uppercase sm:text-4xl">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#101214]/80 sm:text-base">
                    {selectedProject.description}
                  </p>

                  <div className="mt-5 border-l-2 border-[#00BCD4] bg-white/75 p-4">
                    <div className="font-mono-tech flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#101214] uppercase">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#00BCD4]" />
                      <span>ARCHITECTURAL IMPLEMENTATION NOTE</span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#101214]/80">
                      {selectedProject.architectureNotes}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between border border-[#DDE3E2] bg-white/70 p-5 md:col-span-4">
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929A9C] uppercase">
                      TECHNOLOGY STACK
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {selectedProject.stack.map((item) => (
                        <span
                          key={item}
                          className="font-mono-tech border border-[#DDE3E2] bg-[#F4F6F5] px-2 py-1 text-[10px] text-[#101214] uppercase"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    {selectedProject.demo && (
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-tech flex items-center justify-center gap-2 bg-[#101214] py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#F4F6F5] uppercase transition-colors hover:bg-[#00BCD4] hover:text-[#101214]"
                      >
                        <span>OPEN LIVE APP</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-tech flex items-center justify-center gap-2 border border-[#DDE3E2] bg-[#F4F6F5] py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#101214] uppercase transition-colors hover:border-[#00BCD4]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GITHUB REPOSITORY</span>
                    </a>
                    {selectedProject.secondaryGithub && (
                      <a
                        href={selectedProject.secondaryGithub}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-tech flex items-center justify-center gap-2 border border-[#DDE3E2] bg-[#F4F6F5] py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#101214] uppercase transition-colors hover:border-[#00BCD4]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>{selectedProject.secondaryGithubLabel}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
