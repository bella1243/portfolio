import { motion } from 'framer-motion'
import { Code2, Globe, Network, Brain, Shield, Zap, type LucideIcon } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'
import { skillCategories } from '../../data/skills'

const iconMap: Record<string, LucideIcon> = { Code2, Globe, Network, Brain, Shield, Zap }

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative" aria-label="Skills">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="02"
          label="Skills"
          title="Skills & expertise"
          subtitle="Programming, networking, security and electrical engineering, the full stack from signal to software."
        />

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Code2
            return (
              <motion.li
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              >
                <TiltCard className="glass rounded-3xl p-6 sm:p-7" max={5}>
                  <div className="tilt-pop">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/20">
                        <Icon className="w-5 h-5 text-amber-400" />
                      </div>
                      <span className="font-display text-sm tabular-nums text-gray-500">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-gray-100 mb-4">{cat.title}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {cat.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-gray-300"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
