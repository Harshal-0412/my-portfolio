
import { Award, GraduationCap, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import {
  certifications,
  achievements,
  education,
} from "../../data/education";

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="container-main">
        <SectionHeading
          label="05 / LEARNING"
          title="Certifications & achievements."
          description="Professional certifications, education and continuous learning milestones."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {certifications.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="content-card flex items-start gap-5"
            >
              <div className="rounded-xl bg-violet-500/10 p-4">
                <Award className="text-violet-300" size={28} />
              </div>

              <div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.issuer}</p>
                <p className="mt-2 text-xs text-zinc-500">{item.type}</p>
              </div>
            </motion.div>
          ))}

          {education.map((item) => (
            <div key={item.institution} className="content-card">
              <GraduationCap className="mb-4 text-violet-300" size={28} />

              <h3 className="font-semibold text-white">{item.degree}</h3>
              <p className="mt-2 text-violet-300">{item.institution}</p>
              <p className="mt-2 text-sm text-zinc-400">
                {item.specialization}
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                {item.period} · {item.score}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mb-5 mt-10 text-xl font-semibold text-white">
          Achievements
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          {achievements.map((item) => (
            <div key={item.title} className="content-card flex gap-4">
              <Trophy className="shrink-0 text-violet-300" size={25} />
              <div>
                <h4 className="font-semibold text-white">{item.title}</h4>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
