import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, FolderGit2 } from 'lucide-react';
import TechIcon from './TechIcon';
import { FEATURED_PROJECTS, MORE_PROJECTS, PERSONAL_INFO } from '../data/portfolioData';

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-slate-200/80 bg-white/70 py-20 backdrop-blur-[1px] md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#0891B2] uppercase">
              03 // PROJECTS
            </p>
            <h2 className="font-heading mt-2 text-3xl leading-[0.95] font-extrabold tracking-tight text-slate-900 uppercase sm:text-4xl">
              Selected web applications
            </h2>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-cyan-700"
          >
            <span>All repositories on GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Featured Live Projects (3-Column Clean Showcase) */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs transition-all duration-200 hover:border-slate-300 hover:shadow-md"
            >
              <div>
                <a
                  href={project.demo || project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </a>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-slate-900">
                      {project.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live
                    </span>
                  </div>

                  <p className="mt-0.5 text-xs font-medium text-slate-400">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                      >
                        <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t border-slate-100 px-6 py-4 text-xs font-medium">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-900 transition-colors hover:text-cyan-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-500 transition-colors hover:text-slate-900"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Additional Projects */}
        <div className="mt-12">
          <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Additional Code Repositories
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
            {MORE_PROJECTS.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#FAFAFA] p-5 transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <FolderGit2 className="h-4 w-4 text-cyan-700" />
                      <h4 className="font-heading text-base font-bold text-slate-900">
                        {project.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-medium">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-slate-900"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                      {project.secondaryGithub && (
                        <a
                          href={project.secondaryGithub}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-slate-500 transition-colors hover:text-slate-900"
                        >
                          <span>{project.secondaryGithubLabel}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/80 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700"
                    >
                      <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
