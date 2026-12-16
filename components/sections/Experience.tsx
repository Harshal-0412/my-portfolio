
import { motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { experiences } from "../../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section-padding section-muted">
      <div className="container-main">
        <SectionHeading
          label="04 / EXPERIENCE"
          title="Where I've worked."
          description="My professional journey and the work I've contributed to."
        />

        <div className="space-y-6">
          {experiences.map((experience, index) => (
            <motion.div
              key={`${experience.company}-${experience.role}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="content-card"
            >
              <div className="flex flex-col justify-between gap-3 md:flex-row">
                <div>
                  <div className="flex items-center gap-2">
                    {experience.type === "Internship" ? (
                      <GraduationCap className="text-violet-300" size={20} />
                    ) : (
                      <BriefcaseBusiness className="text-violet-300" size={20} />
                    )}

                    <h3 className="text-xl font-semibold text-white">
                      {experience.role}
                    </h3>
                  </div>

                  <p className="mt-2 text-violet-300">
                    {experience.company}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    {experience.location}
                  </p>
                </div>

                <span className="h-fit rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400">
                  {experience.period}
                </span>
              </div>

              {experience.project && (
                <p className="mt-5 text-sm text-zinc-300">
                  Project: {experience.project}
                </p>
              )}

              {experience.technologies && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span key={technology} className="skill-tag">
                      {technology}
                    </span>
                  ))}
                </div>
              )}

              <ul className="mt-5 space-y-3">
                {experience.points.map((point, pointIndex) => (
                  <li
                    key={pointIndex}
                    className="flex gap-3 text-sm leading-7 text-zinc-400"
                  >
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
