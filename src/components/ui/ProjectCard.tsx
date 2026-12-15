import { forwardRef, useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { resolveProjectCover, type Project } from '../../data/projects'
import TiltCard from './TiltCard'

interface ProjectCardProps {
  project: Project
  Icon: LucideIcon
  onOpenDetails: () => void
}

/** Whole card is one button: cover, type, title, short description, tech, and "View details". */
const ProjectCard = forwardRef<HTMLButtonElement, ProjectCardProps>(function ProjectCard(
  { project, Icon, onOpenDetails },
  ref
) {
  const [cover, setCover] = useState<string | null>(null)
  const techs = project.technologies.slice(0, 3)
  const extra = project.technologies.length - techs.length

  useEffect(() => {
    let cancelled = false
    resolveProjectCover(project).then((url) => {
      if (!cancelled) setCover(url)
    })
    return () => {
      cancelled = true
    }
  }, [project])

  return (
    <TiltCard className="rounded-3xl" max={6}>
      <button
        ref={ref}
        type="button"
        onClick={onOpenDetails}
        className="project-tile group"
        style={{ ['--project-accent' as string]: project.accent }}
        aria-label={`${project.title}: view project details`}
      >
        {/* Cover */}
        <div className="project-cover relative aspect-[16/10] w-full overflow-hidden">
          {cover ? (
            <img
              src={cover}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <Icon className="h-16 w-16 text-white/70 [.light_&]:text-stone-700/60" strokeWidth={1.25} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent [.light_&]:from-black/20" />
          <span className="tilt-pop absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-sm border border-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white">
            <Icon className="h-3.5 w-3.5" />
            {project.type}
          </span>
        </div>

        {/* Body */}
        <div className="tilt-pop flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-display text-xl font-semibold text-gray-100 leading-snug">{project.title}</h3>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed line-clamp-2">{project.description}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {techs.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-gray-300"
              >
                {t}
              </li>
            ))}
            {extra > 0 && (
              <li className="rounded-full px-2 py-0.5 text-xs font-medium text-gray-500">+{extra}</li>
            )}
          </ul>

          <div className="mt-auto pt-5 flex items-center justify-between text-sm">
            <span className="text-gray-500 tabular-nums">{project.duration}</span>
            <span className="inline-flex items-center gap-1 font-medium text-gray-200 group-hover:text-amber-400 transition-colors">
              View details
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </button>
    </TiltCard>
  )
})

export default ProjectCard
