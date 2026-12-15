import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FolderKanban,
  Car,
  GraduationCap,
  Building2,
  Instagram,
  Lightbulb,
  Gamepad2,
  Zap,
  CalendarCheck2,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import ProjectCard from '../ui/ProjectCard'
import ProjectModal from '../ui/ProjectModal'
import { projects, type Project } from '../../data/projects'

const iconMap: Record<string, LucideIcon> = {
  Car,
  GraduationCap,
  Building2,
  Instagram,
  Lightbulb,
  Gamepad2,
  Zap,
  CalendarCheck2,
}

const categories = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web & EdTech' },
  { id: 'iot', label: 'IoT & Hardware' },
  { id: 'networking', label: 'Networking' },
  { id: 'desktop', label: 'Desktop' },
] as const

type CategoryId = (typeof categories)[number]['id']

function matchesCategory(project: Project, category: CategoryId): boolean {
  if (category === 'all') return true
  const type = project.type.toLowerCase()
  switch (category) {
    case 'web':
      return type.includes('web') || type.includes('edtech') || type.includes('browser')
    case 'iot':
      return type.includes('iot') || type.includes('hardware')
    case 'networking':
      return type.includes('network')
    case 'desktop':
      return type.includes('desktop')
  }
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all')

  const selectedIcon = selected
    ? iconMap[selected.icon] || FolderKanban
    : FolderKanban

  const visibleProjects = projects
    .filter((project) => !project.hidden)
    .filter((project) => matchesCategory(project, activeCategory))

  return (
    <section id="projects" className="section-padding relative" aria-label="Projects">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="04"
          label="Projects"
          title="Selected work"
          subtitle="IoT, hardware communication, networking and web applications. Open any project for the full case study."
        />

        <div className="flex flex-wrap gap-2 mb-8 sm:mb-10" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => {
            const on = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                  on
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                    : 'border-white/10 bg-white/[0.03] text-gray-400 hover:text-gray-200 hover:border-white/20'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleProjects.map((project, i) => {
            const Icon = iconMap[project.icon] || FolderKanban
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  Icon={Icon}
                  onOpenDetails={() => setSelected(project)}
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      <ProjectModal
        project={selected}
        Icon={selectedIcon}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}
