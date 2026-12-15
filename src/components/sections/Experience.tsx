import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import { experiences } from '../../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative" aria-label="Experience">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="03"
          label="Experience"
          title="Where I've worked"
          subtitle="Software engineering, systems administration and industry internships."
        />

        <ol className="relative border-l border-white/10 ml-2 sm:ml-3 space-y-8 sm:space-y-10">
          {experiences.map((exp, i) => (
            <motion.li
              key={exp.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="relative pl-8 sm:pl-12"
            >
              <span
                className="absolute -left-[7px] top-7 h-3.5 w-3.5 rounded-full border-[3px] border-[#08080c] [.light_&]:border-[#ece8e2]"
                style={{ background: 'var(--accent)', boxShadow: '0 0 0 4px color-mix(in srgb, var(--accent) 20%, transparent)' }}
                aria-hidden
              />
              <div className="glass-card sm:p-8 grid md:grid-cols-[180px_1fr] gap-3 md:gap-8">
                <p className="font-display text-2xl font-semibold text-amber-400 tabular-nums">{exp.period}</p>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-gray-100">{exp.company}</h3>
                  <p className="text-sm font-medium text-gray-400 mt-1 mb-4">{exp.role}</p>
                  <ul className="space-y-2.5">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-gray-400 text-sm sm:text-base leading-relaxed">
                        <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full" style={{ background: 'var(--accent)' }} aria-hidden />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
