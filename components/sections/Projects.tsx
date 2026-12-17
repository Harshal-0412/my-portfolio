
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub} from "react-icons/fa";


import { projects } from "../../data/projects";
import { SectionHeading } from "../ui/SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-main">
        <SectionHeading
          label="03 / SELECTED WORK"
          title="Projects I've built."
          description="A selection of AI, machine learning and software development projects."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="content-card flex flex-col"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                  {project.category}
                </span>

                <ArrowUpRight
                  size={20}
                  className="text-zinc-500"
                />
              </div>

              <h3 className="text-xl font-semibold text-white">
                {project.title}
              </h3>

              <p className="mt-2 text-sm text-violet-300">
                {project.subtitle}
              </p>

              <p className="mt-4 text-sm leading-7 text-zinc-400">
                {project.description}
              </p>

              <div className="mt-5">
                <h4 className="mb-3 text-sm font-medium text-zinc-200">
                  Key Features
                </h4>

                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-sm leading-6 text-zinc-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="skill-tag">
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-4 border-t border-white/10 pt-5 mt-6">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-zinc-300 transition hover:text-violet-300"
                  >
                    <FaGithub size={17} />
                    GitHub
                    <ExternalLink size={13} />
                  </a>
                )}

                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-zinc-300 transition hover:text-violet-300"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
