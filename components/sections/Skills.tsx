
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { skills } from "../../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-padding section-muted">
      <div className="container-main">
        <SectionHeading
          label="02 / TECHNICAL EXPERTISE"
          title="Skills & technologies."
          description="Technologies and tools I use to build applications, develop intelligent solutions and solve problems."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map(({ title, icon: Icon, items }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="content-card"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-xl bg-violet-500/10 p-3">
                  <Icon className="text-violet-300" size={23} />
                </div>

                <h3 className="font-semibold text-white">{title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
