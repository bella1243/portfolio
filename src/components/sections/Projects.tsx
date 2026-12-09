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
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Projects"
          subtitle="Selected work across IoT, hardware communication, networking, and web applications"
          icon={FolderKanban}
        />

        <div
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-amber-500/20 to-amber-500/20 border border-amber-500/40 text-amber-400'
                  : 'glass text-gray-400 hover:text-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {visibleProjects.map((project, i) => {
            const Icon = iconMap[project.icon] || FolderKanban
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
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
